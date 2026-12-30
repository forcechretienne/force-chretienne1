-- =====================================================================
-- FORCE CHRÉTIENNE + JOYAU — Base de données Supabase
-- À coller en entier dans Supabase : SQL Editor > New query > Run
-- Le script peut être relancé sans danger (il ne supprime aucune donnée).
-- =====================================================================

create extension if not exists pgcrypto;

-- ---------------------------------------------------------------------
-- 1. Administrateurs : leurs e-mails reçoivent automatiquement le rôle admin
-- ---------------------------------------------------------------------
create table if not exists public.admin_emails (
  email text primary key
);
insert into public.admin_emails (email) values
  ('direction@zematechnologies.com'),
  ('forcechretienne@proton.me')
on conflict do nothing;
alter table public.admin_emails enable row level security;

-- ---------------------------------------------------------------------
-- 2. Profils des membres
-- ---------------------------------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  nom text not null,
  prenoms text not null,
  profession text not null,
  entreprise text default '',
  eglise text not null,
  assemblee text not null,
  naissance date,
  ville text default '',
  tel text default '',
  whatsapp text default '',
  mail text default '',
  bio text default '',
  photo_url text default '',
  carte_path text default '',
  carte_verso_path text default '',
  secteur text default '',
  status text not null default 'pending' check (status in ('pending','active','refused')),
  role text not null default 'member' check (role in ('member','admin')),
  created_at timestamptz not null default now()
);

-- Fonctions utilitaires (security definer pour éviter les boucles de sécurité)
create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role = 'admin');
$$;
create or replace function public.is_active() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.profiles where id = auth.uid() and status = 'active');
$$;

-- Un membre ne peut ni se donner le rôle admin ni se valider lui-même
create or replace function public.profiles_guard() returns trigger
language plpgsql security definer set search_path = public as $$
declare v_email text;
begin
  if tg_op = 'INSERT' then
    if new.id <> auth.uid() and not public.is_admin() then
      raise exception 'Action non autorisée';
    end if;
    select email into v_email from auth.users where id = new.id;
    if exists (select 1 from public.admin_emails a where lower(a.email) = lower(v_email)) then
      new.role := 'admin'; new.status := 'active';
    else
      new.role := 'member'; new.status := 'pending';
    end if;
    if coalesce(new.mail, '') = '' then new.mail := coalesce(v_email, ''); end if;
  elsif tg_op = 'UPDATE' then
    if not public.is_admin() then
      new.role := old.role;
      new.status := case when old.status = 'refused' then 'pending' else old.status end;
    end if;
  end if;
  return new;
end $$;
drop trigger if exists trg_profiles_guard on public.profiles;
create trigger trg_profiles_guard before insert or update on public.profiles
for each row execute function public.profiles_guard();

alter table public.profiles enable row level security;
drop policy if exists "profils lisibles" on public.profiles;
create policy "profils lisibles" on public.profiles for select
  using (id = auth.uid() or public.is_admin() or (status = 'active' and public.is_active()));
drop policy if exists "creer son profil" on public.profiles;
create policy "creer son profil" on public.profiles for insert
  with check (id = auth.uid());
drop policy if exists "modifier son profil" on public.profiles;
create policy "modifier son profil" on public.profiles for update
  using (id = auth.uid() or public.is_admin()) with check (id = auth.uid() or public.is_admin());
drop policy if exists "supprimer son profil" on public.profiles;
create policy "supprimer son profil" on public.profiles for delete
  using (id = auth.uid() or public.is_admin());

-- ---------------------------------------------------------------------
-- 3. Notifications
-- ---------------------------------------------------------------------
create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  kind text not null default 'info',
  text text not null,
  link text default '',
  read boolean not null default false,
  created_at timestamptz not null default now()
);
create index if not exists notifications_user_idx on public.notifications(user_id, created_at desc);
alter table public.notifications enable row level security;
drop policy if exists "mes notifications" on public.notifications;
create policy "mes notifications" on public.notifications for select using (user_id = auth.uid());
drop policy if exists "lire mes notifications" on public.notifications;
create policy "lire mes notifications" on public.notifications for update using (user_id = auth.uid()) with check (user_id = auth.uid());
drop policy if exists "effacer mes notifications" on public.notifications;
create policy "effacer mes notifications" on public.notifications for delete using (user_id = auth.uid());

create or replace function public.notify(p_user uuid, p_kind text, p_text text, p_link text default '')
returns void language sql security definer set search_path = public as $$
  insert into public.notifications(user_id, kind, text, link) values (p_user, p_kind, p_text, coalesce(p_link, ''));
$$;
revoke execute on function public.notify(uuid, text, text, text) from public, anon, authenticated;

create or replace function public.full_name(p uuid) returns text
language sql stable security definer set search_path = public as $$
  select coalesce(prenoms || ' ' || nom, 'Un membre') from public.profiles where id = p;
$$;

-- Notification quand l'admin valide ou refuse une adhésion
create or replace function public.on_profile_status() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if new.status <> old.status then
    if new.status = 'active' then
      perform public.notify(new.id, 'admin', 'Bienvenue ! Votre adhésion à Force Chrétienne a été validée par l''administrateur.');
    elsif new.status = 'refused' then
      perform public.notify(new.id, 'admin', 'Votre adhésion n''a pas pu être validée. Vérifiez votre carte de membre et mettez à jour votre profil.');
    end if;
  end if;
  return new;
end $$;
drop trigger if exists trg_profile_status on public.profiles;
create trigger trg_profile_status after update on public.profiles
for each row execute function public.on_profile_status();

-- ---------------------------------------------------------------------
-- 4. Réseau (mises en relation)
-- ---------------------------------------------------------------------
create table if not exists public.connections (
  id uuid primary key default gen_random_uuid(),
  requester uuid not null references public.profiles(id) on delete cascade,
  addressee uuid not null references public.profiles(id) on delete cascade,
  status text not null default 'pending' check (status in ('pending','accepted')),
  created_at timestamptz not null default now(),
  unique (requester, addressee),
  check (requester <> addressee)
);
alter table public.connections enable row level security;
drop policy if exists "voir mes relations" on public.connections;
create policy "voir mes relations" on public.connections for select using (requester = auth.uid() or addressee = auth.uid());
drop policy if exists "demander une relation" on public.connections;
create policy "demander une relation" on public.connections for insert with check (requester = auth.uid() and status = 'pending' and public.is_active());
drop policy if exists "accepter une relation" on public.connections;
create policy "accepter une relation" on public.connections for update using (addressee = auth.uid()) with check (addressee = auth.uid());
drop policy if exists "retirer une relation" on public.connections;
create policy "retirer une relation" on public.connections for delete using (requester = auth.uid() or addressee = auth.uid());

create or replace function public.on_connection() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if tg_op = 'INSERT' then
    perform public.notify(new.addressee, 'person', public.full_name(new.requester) || ' souhaite rejoindre votre réseau.', 'network');
  elsif new.status = 'accepted' and old.status <> 'accepted' then
    perform public.notify(new.requester, 'person', public.full_name(new.addressee) || ' a accepté votre demande de mise en relation.', 'profile:' || new.addressee);
  end if;
  return new;
end $$;
drop trigger if exists trg_connection on public.connections;
create trigger trg_connection after insert or update on public.connections
for each row execute function public.on_connection();

-- ---------------------------------------------------------------------
-- 5. Fil d'actualité
-- ---------------------------------------------------------------------
create table if not exists public.posts (
  id uuid primary key default gen_random_uuid(),
  author uuid not null references public.profiles(id) on delete cascade,
  kind text not null default 'Publication',
  text text not null,
  image_url text default '',
  created_at timestamptz not null default now()
);
create index if not exists posts_created_idx on public.posts(created_at desc);
create table if not exists public.post_likes (
  post_id uuid references public.posts(id) on delete cascade,
  user_id uuid references public.profiles(id) on delete cascade,
  primary key (post_id, user_id)
);
create table if not exists public.comments (
  id uuid primary key default gen_random_uuid(),
  post_id uuid not null references public.posts(id) on delete cascade,
  author uuid not null references public.profiles(id) on delete cascade,
  text text not null,
  created_at timestamptz not null default now()
);
alter table public.posts enable row level security;
alter table public.post_likes enable row level security;
alter table public.comments enable row level security;
drop policy if exists "lire le fil" on public.posts;
create policy "lire le fil" on public.posts for select using (public.is_active() or public.is_admin());
drop policy if exists "publier" on public.posts;
create policy "publier" on public.posts for insert with check (author = auth.uid() and public.is_active());
drop policy if exists "modifier sa publication" on public.posts;
create policy "modifier sa publication" on public.posts for update using (author = auth.uid()) with check (author = auth.uid());
drop policy if exists "supprimer sa publication" on public.posts;
create policy "supprimer sa publication" on public.posts for delete using (author = auth.uid() or public.is_admin());
drop policy if exists "lire les j'aime" on public.post_likes;
create policy "lire les j'aime" on public.post_likes for select using (public.is_active());
drop policy if exists "aimer" on public.post_likes;
create policy "aimer" on public.post_likes for insert with check (user_id = auth.uid() and public.is_active());
drop policy if exists "ne plus aimer" on public.post_likes;
create policy "ne plus aimer" on public.post_likes for delete using (user_id = auth.uid());
drop policy if exists "lire les commentaires" on public.comments;
create policy "lire les commentaires" on public.comments for select using (public.is_active() or public.is_admin());
drop policy if exists "commenter" on public.comments;
create policy "commenter" on public.comments for insert with check (author = auth.uid() and public.is_active());
drop policy if exists "supprimer son commentaire" on public.comments;
create policy "supprimer son commentaire" on public.comments for delete using (author = auth.uid() or public.is_admin());

create or replace function public.on_comment() returns trigger
language plpgsql security definer set search_path = public as $$
declare v_author uuid;
begin
  select author into v_author from public.posts where id = new.post_id;
  if v_author is not null and v_author <> new.author then
    perform public.notify(v_author, 'comment', public.full_name(new.author) || ' a commenté votre publication.', 'home');
  end if;
  return new;
end $$;
drop trigger if exists trg_comment on public.comments;
create trigger trg_comment after insert on public.comments
for each row execute function public.on_comment();

-- ---------------------------------------------------------------------
-- 6. Messagerie
-- ---------------------------------------------------------------------
create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  sender uuid not null references public.profiles(id) on delete cascade,
  recipient uuid not null references public.profiles(id) on delete cascade,
  text text not null,
  read_at timestamptz,
  created_at timestamptz not null default now(),
  check (sender <> recipient)
);
create index if not exists messages_pair_idx on public.messages(sender, recipient, created_at desc);
create index if not exists messages_recipient_idx on public.messages(recipient, created_at desc);
alter table public.messages enable row level security;
drop policy if exists "mes messages" on public.messages;
create policy "mes messages" on public.messages for select using (sender = auth.uid() or recipient = auth.uid());
drop policy if exists "envoyer un message" on public.messages;
create policy "envoyer un message" on public.messages for insert with check (sender = auth.uid() and public.is_active());
drop policy if exists "marquer comme lu" on public.messages;
create policy "marquer comme lu" on public.messages for update using (recipient = auth.uid()) with check (recipient = auth.uid());

-- ---------------------------------------------------------------------
-- 7. Opportunités : emplois, candidatures, services, affaires
-- ---------------------------------------------------------------------
create table if not exists public.jobs (
  id uuid primary key default gen_random_uuid(),
  author uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  company text not null,
  place text not null,
  contract text not null default 'CDI',
  salary text default 'Selon profil',
  description text not null,
  status text not null default 'pending' check (status in ('pending','online','refused')),
  created_at timestamptz not null default now()
);
alter table public.jobs enable row level security;
drop policy if exists "lire les offres" on public.jobs;
create policy "lire les offres" on public.jobs for select
  using ((status = 'online' and public.is_active()) or author = auth.uid() or public.is_admin());
drop policy if exists "proposer une offre" on public.jobs;
create policy "proposer une offre" on public.jobs for insert with check (author = auth.uid() and public.is_active());
drop policy if exists "modifier une offre" on public.jobs;
create policy "modifier une offre" on public.jobs for update using (author = auth.uid() or public.is_admin()) with check (author = auth.uid() or public.is_admin());
drop policy if exists "supprimer une offre" on public.jobs;
create policy "supprimer une offre" on public.jobs for delete using (author = auth.uid() or public.is_admin());

create or replace function public.jobs_guard() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if not public.is_admin() then
    if tg_op = 'INSERT' then new.status := 'pending';
    else new.status := case when old.status = 'online' and new.status = 'online' then 'pending' else old.status end; end if;
  end if;
  if tg_op = 'UPDATE' and new.status <> old.status then
    if new.status = 'online' then perform public.notify(new.author, 'job', 'Votre offre « ' || new.title || ' » a été validée et publiée.', 'opps');
    elsif new.status = 'refused' then perform public.notify(new.author, 'job', 'Votre offre « ' || new.title || ' » n''a pas été validée par l''administrateur.', 'opps'); end if;
  end if;
  return new;
end $$;
drop trigger if exists trg_jobs_guard on public.jobs;
create trigger trg_jobs_guard before insert or update on public.jobs
for each row execute function public.jobs_guard();

create table if not exists public.applications (
  id uuid primary key default gen_random_uuid(),
  job_id uuid not null references public.jobs(id) on delete cascade,
  applicant uuid not null references public.profiles(id) on delete cascade,
  message text default '',
  cv_path text default '',
  created_at timestamptz not null default now(),
  unique (job_id, applicant)
);
alter table public.applications enable row level security;
drop policy if exists "voir les candidatures" on public.applications;
create policy "voir les candidatures" on public.applications for select
  using (applicant = auth.uid() or public.is_admin() or exists (select 1 from public.jobs j where j.id = job_id and j.author = auth.uid()));
drop policy if exists "postuler" on public.applications;
create policy "postuler" on public.applications for insert with check (applicant = auth.uid() and public.is_active());

create or replace function public.on_application() returns trigger
language plpgsql security definer set search_path = public as $$
declare j record;
begin
  select author, title into j from public.jobs where id = new.job_id;
  perform public.notify(j.author, 'job', public.full_name(new.applicant) || ' a postulé à votre offre « ' || j.title || ' ».', 'opps');
  return new;
end $$;
drop trigger if exists trg_application on public.applications;
create trigger trg_application after insert on public.applications
for each row execute function public.on_application();

create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  author uuid not null references public.profiles(id) on delete cascade,
  cat text not null,
  title text not null,
  description text not null,
  zone text default 'À préciser',
  price text default 'Sur devis',
  created_at timestamptz not null default now()
);
create table if not exists public.deals (
  id uuid primary key default gen_random_uuid(),
  author uuid not null references public.profiles(id) on delete cascade,
  cat text not null default 'Immobilier',
  title text not null,
  price text default 'Prix à débattre',
  place text not null,
  photo_url text default '',
  created_at timestamptz not null default now()
);
alter table public.services enable row level security;
alter table public.deals enable row level security;
drop policy if exists "lire les services" on public.services;
create policy "lire les services" on public.services for select using (public.is_active() or public.is_admin());
drop policy if exists "proposer un service" on public.services;
create policy "proposer un service" on public.services for insert with check (author = auth.uid() and public.is_active());
drop policy if exists "gerer son service" on public.services;
create policy "gerer son service" on public.services for update using (author = auth.uid()) with check (author = auth.uid());
drop policy if exists "supprimer un service" on public.services;
create policy "supprimer un service" on public.services for delete using (author = auth.uid() or public.is_admin());
drop policy if exists "lire les affaires" on public.deals;
create policy "lire les affaires" on public.deals for select using (public.is_active() or public.is_admin());
drop policy if exists "publier une affaire" on public.deals;
create policy "publier une affaire" on public.deals for insert with check (author = auth.uid() and public.is_active());
drop policy if exists "gerer son affaire" on public.deals;
create policy "gerer son affaire" on public.deals for update using (author = auth.uid()) with check (author = auth.uid());
drop policy if exists "supprimer une affaire" on public.deals;
create policy "supprimer une affaire" on public.deals for delete using (author = auth.uid() or public.is_admin());

-- ---------------------------------------------------------------------
-- 8. JOYAU : boutiques et produits (lisibles par tous, même sans compte)
-- ---------------------------------------------------------------------
create table if not exists public.shops (
  id uuid primary key default gen_random_uuid(),
  owner uuid not null unique references public.profiles(id) on delete cascade,
  name text not null,
  whatsapp text not null,
  city text default 'Abidjan',
  description text default '',
  created_at timestamptz not null default now()
);
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  shop_id uuid not null references public.shops(id) on delete cascade,
  owner uuid not null references public.profiles(id) on delete cascade,
  name text not null,
  cat text not null,
  price integer not null check (price >= 0),
  description text default '',
  photo_url text not null,
  opt_label text default '',
  opts text[] not null default '{}',
  size_label text default '',
  sizes text[] not null default '{}',
  status text not null default 'online' check (status in ('online','hidden','hidden_admin')),
  views integer not null default 0,
  clicks integer not null default 0,
  created_at timestamptz not null default now()
);
create index if not exists products_status_idx on public.products(status, created_at desc);
alter table public.shops enable row level security;
alter table public.products enable row level security;
drop policy if exists "boutiques publiques" on public.shops;
create policy "boutiques publiques" on public.shops for select using (true);
drop policy if exists "ouvrir sa boutique" on public.shops;
create policy "ouvrir sa boutique" on public.shops for insert with check (owner = auth.uid() and public.is_active());
drop policy if exists "gerer sa boutique" on public.shops;
create policy "gerer sa boutique" on public.shops for update using (owner = auth.uid()) with check (owner = auth.uid());
drop policy if exists "fermer sa boutique" on public.shops;
create policy "fermer sa boutique" on public.shops for delete using (owner = auth.uid() or public.is_admin());
drop policy if exists "produits publics" on public.products;
create policy "produits publics" on public.products for select using (status = 'online' or owner = auth.uid() or public.is_admin());
drop policy if exists "ajouter un produit" on public.products;
create policy "ajouter un produit" on public.products for insert
  with check (owner = auth.uid() and public.is_active() and exists (select 1 from public.shops s where s.id = shop_id and s.owner = auth.uid()));
drop policy if exists "gerer ses produits" on public.products;
create policy "gerer ses produits" on public.products for update using (owner = auth.uid() or public.is_admin()) with check (owner = auth.uid() or public.is_admin());
drop policy if exists "supprimer un produit" on public.products;
create policy "supprimer un produit" on public.products for delete using (owner = auth.uid() or public.is_admin());

-- Le vendeur ne peut pas annuler un masquage décidé par l'admin, ni gonfler ses compteurs
create or replace function public.products_guard() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if coalesce(current_setting('fc.counter', true), '') = 'on' then return new; end if;
  if not public.is_admin() then
    if tg_op = 'INSERT' then new.status := 'online'; new.views := 0; new.clicks := 0;
    else
      if old.status = 'hidden_admin' or new.status = 'hidden_admin' then new.status := old.status; end if;
      new.views := old.views; new.clicks := old.clicks;
    end if;
  end if;
  return new;
end $$;
drop trigger if exists trg_products_guard on public.products;
create trigger trg_products_guard before insert or update on public.products
for each row execute function public.products_guard();

-- Compteurs de vues et de clics WhatsApp (appelables par tous, y compris sans compte)
create or replace function public.product_view(p_id uuid) returns void
language plpgsql security definer set search_path = public as $$
begin
  perform set_config('fc.counter', 'on', true);
  update public.products set views = views + 1 where id = p_id and status = 'online';
  perform set_config('fc.counter', '', true);
end $$;
create or replace function public.product_click(p_id uuid) returns void
language plpgsql security definer set search_path = public as $$
begin
  perform set_config('fc.counter', 'on', true);
  update public.products set clicks = clicks + 1 where id = p_id and status = 'online';
  perform set_config('fc.counter', '', true);
end $$;
grant execute on function public.product_view(uuid) to anon, authenticated;
grant execute on function public.product_click(uuid) to anon, authenticated;

-- ---------------------------------------------------------------------
-- 9. Statistiques pour l'espace administrateur
-- ---------------------------------------------------------------------
create or replace function public.admin_stats() returns json
language plpgsql stable security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'Réservé aux administrateurs'; end if;
  return json_build_object(
    'members', (select count(*) from public.profiles where status = 'active'),
    'pending', (select count(*) from public.profiles where status = 'pending'),
    'jobs_pending', (select count(*) from public.jobs where status = 'pending'),
    'products', (select count(*) from public.products where status = 'online'),
    'shops', (select count(*) from public.shops)
  );
end $$;
grant execute on function public.admin_stats() to authenticated;

-- Suppression complète de son propre compte (profil + accès)
create or replace function public.delete_my_account() returns void
language plpgsql security definer set search_path = public, auth as $$
begin
  if auth.uid() is null then raise exception 'Non connecté'; end if;
  delete from auth.users where id = auth.uid();
end $$;
grant execute on function public.delete_my_account() to authenticated;

-- ---------------------------------------------------------------------
-- 10. Stockage des photos et documents
-- ---------------------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit) values
  ('avatars', 'avatars', true, 3145728),
  ('cards', 'cards', false, 6291456),
  ('posts', 'posts', true, 6291456),
  ('products', 'products', true, 6291456),
  ('deals', 'deals', true, 6291456),
  ('cvs', 'cvs', false, 6291456)
on conflict (id) do nothing;

-- Chaque utilisateur range ses fichiers dans un dossier à son identifiant : <id>/fichier.jpg
drop policy if exists "fc lire public" on storage.objects;
create policy "fc lire public" on storage.objects for select
  using (bucket_id in ('avatars','posts','products','deals'));
drop policy if exists "fc deposer ses fichiers" on storage.objects;
create policy "fc deposer ses fichiers" on storage.objects for insert to authenticated
  with check (bucket_id in ('avatars','cards','posts','products','deals','cvs') and (storage.foldername(name))[1] = auth.uid()::text);
drop policy if exists "fc remplacer ses fichiers" on storage.objects;
create policy "fc remplacer ses fichiers" on storage.objects for update to authenticated
  using ((storage.foldername(name))[1] = auth.uid()::text and bucket_id in ('avatars','cards','posts','products','deals','cvs'));
drop policy if exists "fc supprimer ses fichiers" on storage.objects;
create policy "fc supprimer ses fichiers" on storage.objects for delete to authenticated
  using ((storage.foldername(name))[1] = auth.uid()::text and bucket_id in ('avatars','cards','posts','products','deals','cvs'));
drop policy if exists "fc cartes et cv prives" on storage.objects;
create policy "fc cartes et cv prives" on storage.objects for select to authenticated
  using (
    bucket_id in ('cards','cvs') and (
      (storage.foldername(name))[1] = auth.uid()::text
      or public.is_admin()
      or (bucket_id = 'cvs' and exists (
        select 1 from public.applications a join public.jobs j on j.id = a.job_id
        where a.cv_path = storage.objects.name and j.author = auth.uid()))
    )
  );

-- ---------------------------------------------------------------------
-- 11. Temps réel (messages et notifications instantanés)
-- ---------------------------------------------------------------------
do $$ begin
  begin alter publication supabase_realtime add table public.messages; exception when others then null; end;
  begin alter publication supabase_realtime add table public.notifications; exception when others then null; end;
end $$;

-- ---------------------------------------------------------------------
-- 12. Droits d'accès de l'API (la sécurité ligne par ligne reste appliquée)
-- ---------------------------------------------------------------------
grant usage on schema public to anon, authenticated;
grant select, insert, update, delete on all tables in schema public to authenticated;
grant select on public.products, public.shops to anon;
grant execute on all functions in schema public to anon, authenticated;
revoke execute on function public.notify(uuid, text, text, text) from public, anon, authenticated;
alter default privileges in schema public grant select, insert, update, delete on tables to authenticated;

-- Ajout : verso de la carte de membre (recto/verso en photos, ou un PDF unique dans carte_path)
alter table public.profiles add column if not exists carte_verso_path text default '';

-- ---------------------------------------------------------------------
-- 13. Notifications sur les téléphones (Web Push)
-- ---------------------------------------------------------------------
create extension if not exists pg_net;

-- Abonnements des téléphones (un par appareil)
create table if not exists public.push_subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  endpoint text not null unique,
  p256dh text not null,
  auth text not null,
  created_at timestamptz not null default now()
);
alter table public.push_subscriptions enable row level security;
drop policy if exists "mes appareils" on public.push_subscriptions;
create policy "mes appareils" on public.push_subscriptions for select using (user_id = auth.uid());
drop policy if exists "retirer mon appareil" on public.push_subscriptions;
create policy "retirer mon appareil" on public.push_subscriptions for delete using (user_id = auth.uid());

create or replace function public.save_push_subscription(p_endpoint text, p_p256dh text, p_auth text) returns void
language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null or not exists (select 1 from public.profiles where id = auth.uid()) then raise exception 'Profil introuvable'; end if;
  delete from public.push_subscriptions where endpoint = p_endpoint;
  insert into public.push_subscriptions(user_id, endpoint, p256dh, auth) values (auth.uid(), p_endpoint, p_p256dh, p_auth);
end $$;
grant execute on function public.save_push_subscription(text, text, text) to authenticated;

-- File d'envoi et clés (privées : aucun accès depuis l'application)
create table if not exists public.push_queue (
  id bigserial primary key,
  user_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  body text not null default '',
  url text not null default '/',
  tag text not null default '',
  created_at timestamptz not null default now(),
  sent_at timestamptz
);
create table if not exists public.push_secrets (
  id int primary key default 1,
  public_key text not null,
  private_jwk jsonb not null
);
alter table public.push_queue enable row level security;
alter table public.push_secrets enable row level security;
revoke all on public.push_queue, public.push_secrets from anon, authenticated;
revoke all on sequence public.push_queue_id_seq from anon, authenticated;
grant usage on schema public to service_role;
grant all on public.push_secrets, public.push_queue, public.push_subscriptions to service_role;
grant usage, select on sequence public.push_queue_id_seq to service_role;

create or replace function public.enqueue_push(p_user uuid, p_title text, p_body text, p_url text, p_tag text) returns void
language sql security definer set search_path = public as $$
  insert into public.push_queue(user_id, title, body, url, tag) values (p_user, p_title, left(coalesce(p_body, ''), 180), coalesce(nullif(p_url, ''), '/'), coalesce(p_tag, ''));
$$;
revoke execute on function public.enqueue_push(uuid, text, text, text, text) from public, anon, authenticated;

-- Chaque élément ajouté à la file déclenche l'envoi par la fonction « push »
create or replace function public.on_push_queue() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  begin
    perform net.http_post(
      url := 'https://clfipjzoyuemaonphjmm.supabase.co/functions/v1/push',
      body := jsonb_build_object('id', new.id),
      headers := jsonb_build_object('Content-Type', 'application/json'),
      timeout_milliseconds := 8000);
  exception when others then null;
  end;
  return new;
end $$;
drop trigger if exists trg_push_queue on public.push_queue;
create trigger trg_push_queue after insert on public.push_queue
for each row execute function public.on_push_queue();

-- Toute notification de l'application part aussi sur le téléphone
create or replace function public.on_notification_push() returns trigger
language plpgsql security definer set search_path = public as $$
declare v_title text; v_url text;
begin
  v_title := case new.kind
    when 'admin' then 'Force Chrétienne'
    when 'person' then 'Mon réseau'
    when 'comment' then 'Nouveau commentaire'
    when 'like' then 'J''aime'
    when 'job' then 'Opportunités'
    else 'Force Chrétienne' end;
  v_url := '/?open=' || coalesce(nullif(new.link, ''), 'notifs');
  perform public.enqueue_push(new.user_id, v_title, new.text, v_url, new.id::text);
  return new;
end $$;
drop trigger if exists trg_notification_push on public.notifications;
create trigger trg_notification_push after insert on public.notifications
for each row execute function public.on_notification_push();

-- Nouveaux messages : notification directe (sans encombrer la liste des notifications)
create or replace function public.on_message_push() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  perform public.enqueue_push(new.recipient, public.full_name(new.sender), new.text, '/?open=chat:' || new.sender, 'msg-' || new.sender);
  return new;
end $$;
drop trigger if exists trg_message_push on public.messages;
create trigger trg_message_push after insert on public.messages
for each row execute function public.on_message_push();

-- Nouvelles activités notifiées
create or replace function public.on_like() returns trigger
language plpgsql security definer set search_path = public as $$
declare v_author uuid;
begin
  select author into v_author from public.posts where id = new.post_id;
  if v_author is not null and v_author <> new.user_id then
    perform public.notify(v_author, 'like', public.full_name(new.user_id) || ' a aimé votre publication.', 'home');
  end if;
  return new;
end $$;
drop trigger if exists trg_like on public.post_likes;
create trigger trg_like after insert on public.post_likes
for each row execute function public.on_like();

-- Les administrateurs sont prévenus des demandes à traiter
create or replace function public.notify_admins(p_text text) returns void
language sql security definer set search_path = public as $$
  select public.notify(id, 'admin', p_text, 'admin') from public.profiles where role = 'admin';
$$;
revoke execute on function public.notify_admins(text) from public, anon, authenticated;

create or replace function public.on_profile_pending() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if new.status = 'pending' and (tg_op = 'INSERT' or old.status <> 'pending') then
    perform public.notify_admins('Nouvelle demande d''adhésion : ' || new.prenoms || ' ' || new.nom || ' (' || new.eglise || ').');
  end if;
  return new;
end $$;
drop trigger if exists trg_profile_pending on public.profiles;
create trigger trg_profile_pending after insert or update on public.profiles
for each row execute function public.on_profile_pending();

create or replace function public.on_job_pending() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if new.status = 'pending' and (tg_op = 'INSERT' or old.status <> 'pending') then
    perform public.notify_admins('Offre d''emploi à valider : « ' || new.title || ' » (' || new.company || ').');
  end if;
  return new;
end $$;
drop trigger if exists trg_job_pending on public.jobs;
create trigger trg_job_pending after insert or update on public.jobs
for each row execute function public.on_job_pending();


-- ---------------------------------------------------------------------
-- 14. Joyau ouvert à tous : comptes vendeurs, validation des boutiques, signalements
-- ---------------------------------------------------------------------
-- Type de compte : membre Force Chrétienne ou simple vendeur Joyau
alter table public.profiles add column if not exists account_type text not null default 'member';
do $$ begin
  alter table public.profiles add constraint profiles_account_type_chk check (account_type in ('member','seller'));
exception when duplicate_object then null; end $$;
alter table public.profiles alter column profession drop not null, alter column eglise drop not null, alter column assemblee drop not null;
alter table public.profiles alter column profession set default '', alter column eglise set default '', alter column assemblee set default '';

-- Seuls les membres validés de Force Chrétienne accèdent au réseau
create or replace function public.is_active() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.profiles where id = auth.uid() and status = 'active' and account_type = 'member');
$$;
-- Peut vendre sur Joyau : tout compte non refusé (la boutique est ensuite validée par l'admin)
create or replace function public.can_sell() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.profiles where id = auth.uid() and status in ('active','pending'));
$$;

create or replace function public.profiles_guard() returns trigger
language plpgsql security definer set search_path = public as $$
declare v_email text;
begin
  if tg_op = 'INSERT' then
    if new.id <> auth.uid() and not public.is_admin() then raise exception 'Action non autorisée'; end if;
    select email into v_email from auth.users where id = new.id;
    if exists (select 1 from public.admin_emails a where lower(a.email) = lower(v_email)) then
      new.role := 'admin'; new.status := 'active'; new.account_type := 'member';
    elsif coalesce(new.account_type, 'member') = 'seller' then
      new.role := 'member'; new.status := 'active'; new.account_type := 'seller';
    else
      new.role := 'member'; new.status := 'pending'; new.account_type := 'member';
    end if;
    if coalesce(new.mail, '') = '' then new.mail := coalesce(v_email, ''); end if;
  elsif tg_op = 'UPDATE' then
    if not public.is_admin() then
      new.role := old.role;
      if old.account_type = 'seller' and new.account_type = 'member' then
        new.status := 'pending';            -- un vendeur demande à rejoindre le réseau
      else
        new.account_type := old.account_type;
        new.status := case when old.status = 'refused' and old.account_type = 'member' then 'pending' else old.status end;
      end if;
    end if;
  end if;
  return new;
end $$;

drop policy if exists "profils lisibles" on public.profiles;
create policy "profils lisibles" on public.profiles for select
  using (id = auth.uid() or public.is_admin() or (status = 'active' and account_type = 'member' and public.is_active()));

-- Boutiques : validation par l'administrateur, badge « membre vérifié »
-- Les boutiques déjà ouvertes restent visibles (une seule fois, à l'ajout de la colonne)
do $$ begin
  if not exists (select 1 from information_schema.columns where table_schema = 'public' and table_name = 'shops' and column_name = 'status') then
    alter table public.shops add column status text not null default 'pending';
    update public.shops set status = 'active';
  end if;
end $$;
alter table public.shops add column if not exists verified boolean not null default false;
do $$ begin
  alter table public.shops add constraint shops_status_chk check (status in ('pending','active','suspended'));
exception when duplicate_object then null; end $$;

create or replace function public.shops_guard() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  new.verified := exists (select 1 from public.profiles p where p.id = new.owner and p.status = 'active' and p.account_type = 'member');
  if not public.is_admin() then
    if tg_op = 'INSERT' then new.status := 'pending';
    else new.status := old.status; end if;
  end if;
  return new;
end $$;
drop trigger if exists trg_shops_guard on public.shops;
create trigger trg_shops_guard before insert or update on public.shops
for each row execute function public.shops_guard();

create or replace function public.on_shop_status() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if tg_op = 'INSERT' then
    if new.status = 'pending' then
      perform public.notify_admins('Nouvelle boutique Joyau à valider : « ' || new.name || ' » (' || coalesce(new.city, '') || ').');
    end if;
  elsif new.status <> old.status then
    if new.status = 'active' then
      perform public.notify(new.owner, 'joyau', 'Votre boutique « ' || new.name || ' » est validée : vos produits sont maintenant visibles sur Joyau.', 'shop');
    elsif new.status = 'suspended' then
      perform public.notify(new.owner, 'joyau', 'Votre boutique « ' || new.name || ' » a été suspendue par l''administrateur. Contactez Force Chrétienne pour en savoir plus.', 'shop');
    end if;
  end if;
  return new;
end $$;
drop trigger if exists trg_shop_status on public.shops;
create trigger trg_shop_status after insert or update on public.shops
for each row execute function public.on_shop_status();

-- Le badge suit le statut du propriétaire (validation, suspension, passage au réseau)
create or replace function public.on_profile_verified() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if new.status is distinct from old.status or new.account_type is distinct from old.account_type then
    update public.shops set verified = (new.status = 'active' and new.account_type = 'member') where owner = new.id;
  end if;
  return new;
end $$;
drop trigger if exists trg_profile_verified on public.profiles;
create trigger trg_profile_verified after update on public.profiles
for each row execute function public.on_profile_verified();

drop policy if exists "boutiques publiques" on public.shops;
create policy "boutiques publiques" on public.shops for select using (status = 'active' or owner = auth.uid() or public.is_admin());
drop policy if exists "ouvrir sa boutique" on public.shops;
create policy "ouvrir sa boutique" on public.shops for insert with check (owner = auth.uid() and public.can_sell());
drop policy if exists "gerer sa boutique" on public.shops;
create policy "gerer sa boutique" on public.shops for update using (owner = auth.uid() or public.is_admin()) with check (owner = auth.uid() or public.is_admin());

-- Produits : visibles seulement si la boutique est validée ; publication instantanée ensuite
drop policy if exists "produits publics" on public.products;
create policy "produits publics" on public.products for select
  using ((status = 'online' and exists (select 1 from public.shops s where s.id = shop_id and s.status = 'active')) or owner = auth.uid() or public.is_admin());
drop policy if exists "ajouter un produit" on public.products;
create policy "ajouter un produit" on public.products for insert
  with check (owner = auth.uid() and public.can_sell() and exists (select 1 from public.shops s where s.id = shop_id and s.owner = auth.uid()));

-- Signalements (ouverts à tous, même sans compte)
create table if not exists public.reports (
  id uuid primary key default gen_random_uuid(),
  reporter uuid references public.profiles(id) on delete set null,
  product_id uuid references public.products(id) on delete cascade,
  shop_id uuid references public.shops(id) on delete cascade,
  reason text not null check (char_length(reason) between 3 and 500),
  status text not null default 'open' check (status in ('open','done')),
  created_at timestamptz not null default now()
);
alter table public.reports enable row level security;
drop policy if exists "signaler" on public.reports;
create policy "signaler" on public.reports for insert with check (reporter is null or reporter = auth.uid());
drop policy if exists "lire les signalements" on public.reports;
create policy "lire les signalements" on public.reports for select using (public.is_admin());
drop policy if exists "traiter les signalements" on public.reports;
create policy "traiter les signalements" on public.reports for update using (public.is_admin()) with check (public.is_admin());
grant insert on public.reports to anon;
grant select, insert, update on public.reports to authenticated;

create or replace function public.on_report() returns trigger
language plpgsql security definer set search_path = public as $$
declare v_name text;
begin
  select coalesce((select name from public.products where id = new.product_id), (select name from public.shops where id = new.shop_id), 'Joyau') into v_name;
  perform public.notify_admins('Signalement sur Joyau : « ' || v_name || ' » — ' || left(new.reason, 120));
  return new;
end $$;
drop trigger if exists trg_report on public.reports;
create trigger trg_report after insert on public.reports
for each row execute function public.on_report();

create or replace function public.admin_stats() returns json
language plpgsql stable security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'Réservé aux administrateurs'; end if;
  return json_build_object(
    'members', (select count(*) from public.profiles where status = 'active' and account_type = 'member'),
    'sellers', (select count(*) from public.profiles where account_type = 'seller'),
    'pending', (select count(*) from public.profiles where status = 'pending'),
    'jobs_pending', (select count(*) from public.jobs where status = 'pending'),
    'products', (select count(*) from public.products where status = 'online'),
    'shops', (select count(*) from public.shops where status = 'active'),
    'shops_pending', (select count(*) from public.shops where status = 'pending'),
    'reports', (select count(*) from public.reports where status = 'open')
  );
end $$;


-- Les notifications Joyau arrivent sur le téléphone avec le titre « Joyau »
create or replace function public.on_notification_push() returns trigger
language plpgsql security definer set search_path = public as $$
declare v_title text; v_url text;
begin
  v_title := case new.kind
    when 'admin' then 'Force Chrétienne'
    when 'person' then 'Mon réseau'
    when 'comment' then 'Nouveau commentaire'
    when 'like' then 'J''aime'
    when 'job' then 'Opportunités'
    when 'joyau' then 'Joyau'
    else 'Force Chrétienne' end;
  v_url := '/?open=' || coalesce(nullif(new.link, ''), 'notifs');
  perform public.enqueue_push(new.user_id, v_title, new.text, v_url, new.id::text);
  return new;
end $$;

grant execute on function public.can_sell() to anon, authenticated;
update public.shops set verified = verified;  -- calcule le badge des boutiques existantes


-- ---------------------------------------------------------------------
-- 15. Joyau sans mention de Force Chrétienne (notifications des vendeurs)
-- ---------------------------------------------------------------------
create or replace function public.on_shop_status() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if tg_op = 'INSERT' then
    if new.status = 'pending' then
      perform public.notify_admins('Nouvelle boutique Joyau à valider : « ' || new.name || ' » (' || coalesce(new.city, '') || ').');
    end if;
  elsif new.status <> old.status then
    if new.status = 'active' then
      perform public.notify(new.owner, 'joyau', 'Votre boutique « ' || new.name || ' » est validée : vos produits sont maintenant visibles sur Joyau.', 'shop');
    elsif new.status = 'suspended' then
      perform public.notify(new.owner, 'joyau', 'Votre boutique « ' || new.name || ' » a été suspendue. Contactez le service client Joyau pour en savoir plus.', 'shop');
    end if;
  end if;
  return new;
end $$;

-- Les notifications Joyau ouvrent l'application Joyau (titre « Joyau », lien /joyau)
create or replace function public.on_notification_push() returns trigger
language plpgsql security definer set search_path = public as $$
declare v_title text; v_url text;
begin
  v_title := case new.kind
    when 'admin' then 'Force Chrétienne'
    when 'person' then 'Mon réseau'
    when 'comment' then 'Nouveau commentaire'
    when 'like' then 'J''aime'
    when 'job' then 'Opportunités'
    when 'joyau' then 'Joyau'
    else 'Force Chrétienne' end;
  v_url := case when new.kind = 'joyau' then '/joyau?open=' else '/?open=' end || coalesce(nullif(new.link, ''), 'notifs');
  perform public.enqueue_push(new.user_id, v_title, new.text, v_url, new.id::text);
  return new;
end $$;


-- ---------------------------------------------------------------------
-- 16. Joyau : boutiques (produits) et espaces prestataires (services) distincts
-- ---------------------------------------------------------------------
alter table public.shops add column if not exists kind text not null default 'boutique';
alter table public.shops add column if not exists metier text not null default '';
alter table public.shops add column if not exists zone text not null default '';
alter table public.shops add column if not exists experience text not null default '';
do $$ begin
  alter table public.shops add constraint shops_kind_chk check (kind in ('boutique','services'));
exception when duplicate_object then null; end $$;
-- Un vendeur peut avoir une boutique ET un espace prestataire (un de chaque)
alter table public.shops drop constraint if exists shops_owner_key;
do $$ begin
  alter table public.shops add constraint shops_owner_kind_key unique (owner, kind);
exception when duplicate_object or duplicate_table then null; end $$;

alter table public.products add column if not exists kind text not null default 'produit';
alter table public.products add column if not exists price_mode text not null default 'fixe';
alter table public.products add column if not exists zone text not null default '';
alter table public.products add column if not exists delai text not null default '';
alter table public.products add column if not exists photos text[] not null default '{}';
do $$ begin
  alter table public.products add constraint products_kind_chk check (kind in ('produit','service'));
exception when duplicate_object then null; end $$;
do $$ begin
  alter table public.products add constraint products_price_mode_chk check (price_mode in ('fixe','des','devis'));
exception when duplicate_object then null; end $$;

-- Le type d'annonce suit toujours le type de l'espace (boutique → produit, prestataire → service)
create or replace function public.products_kind() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  select case when s.kind = 'services' then 'service' else 'produit' end into new.kind from public.shops s where s.id = new.shop_id;
  if new.kind = 'produit' then new.price_mode := 'fixe'; end if;
  if new.price_mode = 'devis' then new.price := 0; end if;
  return new;
end $$;
drop trigger if exists trg_products_kind on public.products;
create trigger trg_products_kind before insert or update on public.products
for each row execute function public.products_kind();

-- Notifications adaptées : boutique ou espace prestataire
create or replace function public.on_shop_status() returns trigger
language plpgsql security definer set search_path = public as $$
declare v_what text;
begin
  v_what := case when new.kind = 'services' then 'Votre espace prestataire' else 'Votre boutique' end;
  if tg_op = 'INSERT' then
    if new.status = 'pending' then
      perform public.notify_admins(case when new.kind = 'services' then 'Nouveau prestataire Joyau à valider : « ' else 'Nouvelle boutique Joyau à valider : « ' end || new.name || ' » (' || coalesce(nullif(new.metier, ''), new.city, '') || ').');
    end if;
  elsif new.status <> old.status then
    if new.status = 'active' then
      perform public.notify(new.owner, 'joyau', v_what || ' « ' || new.name || ' » est validé' || case when new.kind = 'services' then '' else 'e' end || ' : vos annonces sont maintenant visibles sur Joyau.', 'shop');
    elsif new.status = 'suspended' then
      perform public.notify(new.owner, 'joyau', v_what || ' « ' || new.name || ' » a été suspendu' || case when new.kind = 'services' then '' else 'e' end || '. Contactez le service client Joyau pour en savoir plus.', 'shop');
    end if;
  end if;
  return new;
end $$;


-- ---------------------------------------------------------------------
-- 17. Joyau : fiche technique par catégorie, stock et plusieurs photos
-- ---------------------------------------------------------------------
alter table public.products add column if not exists specs jsonb not null default '{}'::jsonb;
alter table public.products add column if not exists stock integer;
do $$ begin
  alter table public.products add constraint products_stock_chk check (stock is null or stock >= 0);
exception when duplicate_object then null; end $$;
create index if not exists products_cat_idx on public.products(cat, status);


-- ---------------------------------------------------------------------
-- 18. Joyau : espace immobilier (maisons à louer, maisons à vendre, hôtels, résidences meublées, terrains)
-- ---------------------------------------------------------------------
alter table public.shops drop constraint if exists shops_kind_chk;
alter table public.shops add constraint shops_kind_chk check (kind in ('boutique','services','immobilier'));
alter table public.products drop constraint if exists products_kind_chk;
alter table public.products add constraint products_kind_chk check (kind in ('produit','service','immobilier'));

create or replace function public.products_kind() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  select case s.kind when 'services' then 'service' when 'immobilier' then 'immobilier' else 'produit' end into new.kind from public.shops s where s.id = new.shop_id;
  if new.kind <> 'service' then new.price_mode := 'fixe'; end if;
  if new.price_mode = 'devis' then new.price := 0; end if;
  return new;
end $$;

create or replace function public.on_shop_status() returns trigger
language plpgsql security definer set search_path = public as $$
declare v_what text; v_e text;
begin
  v_what := case new.kind when 'services' then 'Votre espace prestataire' when 'immobilier' then 'Votre espace immobilier' else 'Votre boutique' end;
  v_e := case when new.kind = 'boutique' then 'e' else '' end;
  if tg_op = 'INSERT' then
    if new.status = 'pending' then
      perform public.notify_admins(case new.kind when 'services' then 'Nouveau prestataire Joyau à valider : « ' when 'immobilier' then 'Nouvel espace immobilier Joyau à valider : « ' else 'Nouvelle boutique Joyau à valider : « ' end || new.name || ' » (' || coalesce(nullif(new.metier, ''), new.city, '') || ').');
    end if;
  elsif new.status <> old.status then
    if new.status = 'active' then
      perform public.notify(new.owner, 'joyau', v_what || ' « ' || new.name || ' » est validé' || v_e || ' : vos annonces sont maintenant visibles sur Joyau.', 'shop');
    elsif new.status = 'suspended' then
      perform public.notify(new.owner, 'joyau', v_what || ' « ' || new.name || ' » a été suspendu' || v_e || '. Contactez le service client Joyau pour en savoir plus.', 'shop');
    end if;
  end if;
  return new;
end $$;


-- ---------------------------------------------------------------------
-- 19. Joyau : mises en avant payantes (« Le top des ventes », « Recommandé pour vous »)
-- ---------------------------------------------------------------------
create table if not exists public.featured (
  id uuid primary key default gen_random_uuid(),
  slot text not null check (slot in ('top','reco')),
  product_id uuid not null references public.products(id) on delete cascade,
  position integer not null default 0,
  ends_at date,
  created_at timestamptz not null default now(),
  unique (slot, product_id)
);
alter table public.featured enable row level security;
drop policy if exists "mises en avant publiques" on public.featured;
create policy "mises en avant publiques" on public.featured for select using (true);
drop policy if exists "gerer les mises en avant" on public.featured;
create policy "gerer les mises en avant" on public.featured for all using (public.is_admin()) with check (public.is_admin());
grant select on public.featured to anon, authenticated;
grant insert, update, delete on public.featured to authenticated;

-- 5 articles au maximum par bannière
create or replace function public.featured_limit() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if (select count(*) from public.featured where slot = new.slot) >= 5 then
    raise exception 'Cette bannière contient déjà 5 articles.';
  end if;
  return new;
end $$;
drop trigger if exists trg_featured_limit on public.featured;
create trigger trg_featured_limit before insert on public.featured
for each row execute function public.featured_limit();


-- ---------------------------------------------------------------------
-- 20. Joyau : bannières de la page d'accueil gérées par l'administrateur
-- ---------------------------------------------------------------------
create table if not exists public.banners (
  id uuid primary key default gen_random_uuid(),
  slot text not null check (slot in ('hero','promo')),
  position integer not null default 0,
  tag text not null default '',
  title text not null,
  text text not null default '',
  image_url text not null default '',
  theme text not null default 'nuit',
  btn_label text not null default 'Voir',
  action_type text not null default 'cat' check (action_type in ('cat','product','shop','none')),
  action_value text not null default '',
  active boolean not null default true,
  ends_at date,
  created_at timestamptz not null default now()
);
alter table public.banners enable row level security;
drop policy if exists "bannieres publiques" on public.banners;
create policy "bannieres publiques" on public.banners for select using (true);
drop policy if exists "gerer les bannieres" on public.banners;
create policy "gerer les bannieres" on public.banners for all using (public.is_admin()) with check (public.is_admin());
grant select on public.banners to anon, authenticated;
grant insert, update, delete on public.banners to authenticated;

-- Contenu de départ (les bannières actuelles), seulement si la table est vide
insert into public.banners (slot, position, tag, title, text, image_url, theme, btn_label, action_type, action_value)
select * from (values
  ('hero', 0, 'NOUVEAU', 'Achetez en confiance, en un message.', 'Choisissez, puis commandez directement sur WhatsApp', 'https://images.unsplash.com/photo-1605733513597-a8f8341084e6?w=640&q=70&auto=format&fit=crop', 'nuit', 'Voir les annonces', 'cat', 'Tout'),
  ('hero', 1, 'MODE', 'Wax, sacs et baskets.', 'Les créateurs d''ici', 'https://images.unsplash.com/photo-1709809081557-78f803ce93a0?w=640&q=70&auto=format&fit=crop', 'rouge', 'Découvrir', 'cat', 'Mode'),
  ('hero', 2, 'BIJOUX & MONTRES', 'Des cadeaux qui brillent.', 'Colliers, montres et parures', 'https://images.unsplash.com/photo-1783541507490-edb026e2a961?w=640&q=70&auto=format&fit=crop', 'clair', 'Voir', 'cat', 'Bijoux & Montres'),
  ('promo', 0, 'SAVEURS D''ICI', 'Le goût du pays, commandé en un message.', 'Attiéké, bissap, gâteaux maison', 'https://images.unsplash.com/photo-1665332195309-9d75071138f0?w=640&q=70&auto=format&fit=crop', 'rouge2', 'Commander', 'cat', 'Gastronomie'),
  ('promo', 1, 'IMMOBILIER', 'Votre prochain chez-vous est sur Joyau.', 'Maisons, hôtels, résidences meublées et terrains', 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=640&q=70&auto=format&fit=crop', 'nuit', 'Voir les biens', 'cat', 'Immobilier'),
  ('promo', 2, 'PRESTATIONS DE SERVICES', 'Un artisan de confiance, en un message.', 'Menuisiers, plombiers, ferronniers, faniko…', 'https://images.unsplash.com/photo-1561297331-a9c00b9c2c44?w=640&q=70&auto=format&fit=crop', 'jaune', 'Trouver un pro', 'cat', 'Services')
) as v(slot, position, tag, title, text, image_url, theme, btn_label, action_type, action_value)
where not exists (select 1 from public.banners);

select 'bannieres OK' as resultat, (select count(*) from public.banners) as nombre;

-- ---------------------------------------------------------------------
-- 21. Joyau : vendeurs sans e-mail (connexion par numéro WhatsApp) et numéro d'appel
-- ---------------------------------------------------------------------
-- Numéro pour les appels, affiché sur la boutique (le WhatsApp reste pour les commandes)
alter table public.shops add column if not exists tel text not null default '';

-- L'adresse interne des comptes sans e-mail (…@joyau.invalid) n'est jamais recopiée dans le profil
create or replace function public.profiles_guard() returns trigger
language plpgsql security definer set search_path = public as $$
declare v_email text;
begin
  if tg_op = 'INSERT' then
    if new.id <> auth.uid() and not public.is_admin() then raise exception 'Action non autorisée'; end if;
    select email into v_email from auth.users where id = new.id;
    if exists (select 1 from public.admin_emails a where lower(a.email) = lower(v_email)) then
      new.role := 'admin'; new.status := 'active'; new.account_type := 'member';
    elsif coalesce(new.account_type, 'member') = 'seller' then
      new.role := 'member'; new.status := 'active'; new.account_type := 'seller';
    else
      new.role := 'member'; new.status := 'pending'; new.account_type := 'member';
    end if;
    if coalesce(new.mail, '') = '' and coalesce(v_email, '') not like '%@joyau.invalid' then new.mail := coalesce(v_email, ''); end if;
  elsif tg_op = 'UPDATE' then
    if not public.is_admin() then
      new.role := old.role;
      if old.account_type = 'seller' and new.account_type = 'member' then
        new.status := 'pending';            -- un vendeur demande à rejoindre le réseau
      else
        new.account_type := old.account_type;
        new.status := case when old.status = 'refused' and old.account_type = 'member' then 'pending' else old.status end;
      end if;
    end if;
  end if;
  return new;
end $$;

-- Mot de passe oublié sans e-mail : le vendeur prévient l'administrateur, qui lui remet un mot de passe provisoire
create table if not exists public.password_requests (
  phone text primary key,
  created_at timestamptz not null default now()
);
alter table public.password_requests enable row level security;

create or replace function public.ask_password_reset(p_phone text) returns boolean
language plpgsql security definer set search_path = public as $$
declare d text; v_id uuid; v_name text;
begin
  d := regexp_replace(coalesce(p_phone, ''), '\D', '', 'g');
  if left(d, 2) = '00' then d := substr(d, 3); end if;
  if length(d) = 10 then d := '225' || d; end if;
  select u.id into v_id from auth.users u where u.email = d || '@joyau.invalid';
  if v_id is null then return false; end if;
  if exists (select 1 from public.password_requests where phone = d and created_at > now() - interval '30 minutes') then return true; end if;
  insert into public.password_requests (phone, created_at) values (d, now()) on conflict (phone) do update set created_at = now();
  select trim(coalesce(prenoms, '') || ' ' || coalesce(nom, '')) into v_name from public.profiles where id = v_id;
  perform public.notify_admins('Mot de passe oublié : ' || coalesce(nullif(v_name, ''), 'un vendeur Joyau') || ' (WhatsApp +' || d || ') demande un nouveau mot de passe. Espace administrateur → Comptes → « Nouveau mot de passe ».');
  return true;
end $$;
grant execute on function public.ask_password_reset(text) to anon, authenticated;

select 'vendeurs sans e-mail OK' as resultat;

-- ---------------------------------------------------------------------
-- 22. Modifier son commentaire, retirer sa candidature
-- ---------------------------------------------------------------------
alter table public.comments add column if not exists edited boolean not null default false;
drop policy if exists "modifier son commentaire" on public.comments;
create policy "modifier son commentaire" on public.comments for update using (author = auth.uid()) with check (author = auth.uid());
grant update on public.comments to authenticated;

drop policy if exists "retirer sa candidature" on public.applications;
create policy "retirer sa candidature" on public.applications for delete using (applicant = auth.uid());
grant delete on public.applications to authenticated;

select 'modifications OK' as resultat;

-- ---------------------------------------------------------------------
-- 23. Opportunités : informations propres à chaque type (emploi, service, immobilier, véhicule, matériel, partenariat)
-- ---------------------------------------------------------------------
alter table public.jobs add column if not exists details jsonb not null default '{}'::jsonb;
alter table public.services add column if not exists details jsonb not null default '{}'::jsonb;
alter table public.services add column if not exists photos text[] not null default '{}';
alter table public.deals add column if not exists details jsonb not null default '{}'::jsonb;
alter table public.deals add column if not exists photos text[] not null default '{}';

select 'opportunites OK' as resultat;

-- ---------------------------------------------------------------------
-- 24. Candidatures détaillées : expérience, diplôme, disponibilité, lettre, photo
-- ---------------------------------------------------------------------
alter table public.applications add column if not exists details jsonb not null default '{}'::jsonb;
alter table public.applications add column if not exists letter_path text not null default '';
alter table public.applications add column if not exists photo_path text not null default '';

-- Le recruteur peut ouvrir le CV, la lettre et la photo des candidats à ses offres
drop policy if exists "fc cartes et cv prives" on storage.objects;
create policy "fc cartes et cv prives" on storage.objects for select to authenticated
  using (
    bucket_id in ('cards','cvs') and (
      (storage.foldername(name))[1] = auth.uid()::text
      or public.is_admin()
      or (bucket_id = 'cvs' and exists (
        select 1 from public.applications a join public.jobs j on j.id = a.job_id
        where storage.objects.name in (a.cv_path, a.letter_path, a.photo_path) and j.author = auth.uid()))
    )
  );

select 'candidatures OK' as resultat;

-- ---------------------------------------------------------------------
-- 25. CV sur le profil, visible par tous les membres validés
-- ---------------------------------------------------------------------
alter table public.profiles add column if not exists cv_path text not null default '';
alter table public.profiles add column if not exists cv_at timestamptz;

drop policy if exists "fc cartes et cv prives" on storage.objects;
create policy "fc cartes et cv prives" on storage.objects for select to authenticated
  using (
    bucket_id in ('cards','cvs') and (
      (storage.foldername(name))[1] = auth.uid()::text
      or public.is_admin()
      or (bucket_id = 'cvs' and exists (
        select 1 from public.applications a join public.jobs j on j.id = a.job_id
        where storage.objects.name in (a.cv_path, a.letter_path, a.photo_path) and j.author = auth.uid()))
      or (bucket_id = 'cvs' and public.is_active() and exists (
        select 1 from public.profiles p where p.cv_path <> '' and p.cv_path = storage.objects.name and p.status = 'active'))
    )
  );

select 'cv du profil OK' as resultat;

-- ---------------------------------------------------------------------
-- 26. Photo de couverture du profil
-- ---------------------------------------------------------------------
alter table public.profiles add column if not exists cover_url text not null default '';

select 'couverture OK' as resultat;

-- ---------------------------------------------------------------------
-- 27. Emplois : offres publiées sans validation, annonces des candidats
-- ---------------------------------------------------------------------
-- Les offres d'emploi sont en ligne dès leur publication (l'administrateur peut toujours les retirer)
create or replace function public.jobs_guard() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if not public.is_admin() then
    if tg_op = 'INSERT' then new.status := 'online';
    else new.status := old.status; end if;
  end if;
  if tg_op = 'UPDATE' and new.status <> old.status then
    if new.status = 'refused' then perform public.notify(new.author, 'job', 'Votre offre « ' || new.title || ' » a été retirée par l''administrateur.', 'opps'); end if;
  end if;
  return new;
end $$;
update public.jobs set status = 'online' where status = 'pending';

-- Annonces des candidats (« je cherche un emploi »)
create table if not exists public.seekers (
  id uuid primary key default gen_random_uuid(),
  author uuid not null references public.profiles(id) on delete cascade,
  title text not null check (char_length(title) between 2 and 160),
  details jsonb not null default '{}'::jsonb,
  cv_path text not null default '',
  created_at timestamptz not null default now()
);
alter table public.seekers enable row level security;
drop policy if exists "voir les candidats" on public.seekers;
create policy "voir les candidats" on public.seekers for select using (public.is_active() or public.is_admin());
drop policy if exists "publier sa candidature" on public.seekers;
create policy "publier sa candidature" on public.seekers for insert with check (author = auth.uid() and public.is_active());
drop policy if exists "modifier sa candidature" on public.seekers;
create policy "modifier sa candidature" on public.seekers for update using (author = auth.uid()) with check (author = auth.uid());
drop policy if exists "retirer sa candidature publiee" on public.seekers;
create policy "retirer sa candidature publiee" on public.seekers for delete using (author = auth.uid() or public.is_admin());
grant select, insert, update, delete on public.seekers to authenticated;

-- Les membres peuvent ouvrir le CV joint à une annonce de candidat
drop policy if exists "fc cartes et cv prives" on storage.objects;
create policy "fc cartes et cv prives" on storage.objects for select to authenticated
  using (
    bucket_id in ('cards','cvs') and (
      (storage.foldername(name))[1] = auth.uid()::text
      or public.is_admin()
      or (bucket_id = 'cvs' and exists (
        select 1 from public.applications a join public.jobs j on j.id = a.job_id
        where storage.objects.name in (a.cv_path, a.letter_path, a.photo_path) and j.author = auth.uid()))
      or (bucket_id = 'cvs' and public.is_active() and exists (
        select 1 from public.profiles p where p.cv_path <> '' and p.cv_path = storage.objects.name and p.status = 'active'))
      or (bucket_id = 'cvs' and public.is_active() and exists (
        select 1 from public.seekers s where s.cv_path <> '' and s.cv_path = storage.objects.name))
    )
  );

select 'emplois OK' as resultat;

-- ---------------------------------------------------------------------
-- 28. CV retiré des profils : il est joint à chaque candidature
-- ---------------------------------------------------------------------
alter table public.profiles disable trigger trg_profiles_guard;
update public.profiles set cv_path = '', cv_at = null where cv_path <> '';
alter table public.profiles enable trigger trg_profiles_guard;

drop policy if exists "fc cartes et cv prives" on storage.objects;
create policy "fc cartes et cv prives" on storage.objects for select to authenticated
  using (
    bucket_id in ('cards','cvs') and (
      (storage.foldername(name))[1] = auth.uid()::text
      or public.is_admin()
      or (bucket_id = 'cvs' and exists (
        select 1 from public.applications a join public.jobs j on j.id = a.job_id
        where storage.objects.name in (a.cv_path, a.letter_path, a.photo_path) and j.author = auth.uid()))
      or (bucket_id = 'cvs' and public.is_active() and exists (
        select 1 from public.seekers s where s.cv_path <> '' and s.cv_path = storage.objects.name))
    )
  );

select 'cv des profils retire' as resultat;

-- ---------------------------------------------------------------------
-- 29. Bannières Joyau : image en plein écran (ou encadrée) et partie de la photo à garder visible
-- ---------------------------------------------------------------------
alter table public.banners add column if not exists layout text not null default 'full';
alter table public.banners add column if not exists focus text not null default 'center';
do $$ begin
  alter table public.banners add constraint banners_layout_chk check (layout in ('full','cadre'));
exception when duplicate_object then null; end $$;
do $$ begin
  alter table public.banners add constraint banners_focus_chk check (focus in ('left','center','right'));
exception when duplicate_object then null; end $$;

select 'bannieres plein ecran OK' as resultat;

-- 30. Événements : agenda Force Chrétienne (date, lieu, participants, rappel la veille)
create table if not exists public.events (
  id uuid primary key default gen_random_uuid(),
  author uuid not null references public.profiles(id) on delete cascade,
  title text not null check (char_length(title) between 3 and 140),
  kind text not null default 'Conférence',
  description text not null default '',
  starts_at timestamptz not null,
  ends_at timestamptz,
  mode text not null default 'place' check (mode in ('place','online')),
  place text not null default '',
  city text not null default '',
  online_url text not null default '',
  capacity integer check (capacity is null or capacity > 0),
  image_url text not null default '',
  reminded boolean not null default false,
  created_at timestamptz not null default now(),
  check (ends_at is null or ends_at >= starts_at)
);
create index if not exists events_starts_idx on public.events(starts_at);
create table if not exists public.event_attendees (
  event_id uuid not null references public.events(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (event_id, user_id)
);
create index if not exists event_attendees_user_idx on public.event_attendees(user_id);
alter table public.events enable row level security;
alter table public.event_attendees enable row level security;
drop policy if exists "voir les evenements" on public.events;
create policy "voir les evenements" on public.events for select using (public.is_active() or public.is_admin());
drop policy if exists "publier un evenement" on public.events;
create policy "publier un evenement" on public.events for insert with check (author = auth.uid() and public.is_active());
drop policy if exists "modifier son evenement" on public.events;
create policy "modifier son evenement" on public.events for update using (author = auth.uid()) with check (author = auth.uid());
drop policy if exists "supprimer un evenement" on public.events;
create policy "supprimer un evenement" on public.events for delete using (author = auth.uid() or public.is_admin());
drop policy if exists "voir les participants" on public.event_attendees;
create policy "voir les participants" on public.event_attendees for select using (public.is_active() or public.is_admin());
drop policy if exists "participer" on public.event_attendees;
create policy "participer" on public.event_attendees for insert with check (user_id = auth.uid() and public.is_active());
drop policy if exists "ne plus participer" on public.event_attendees;
create policy "ne plus participer" on public.event_attendees for delete using (user_id = auth.uid() or public.is_admin());

-- L'événement apparaît aussi dans le fil, sous forme de publication liée
alter table public.posts add column if not exists event_id uuid references public.events(id) on delete cascade;
create unique index if not exists posts_event_idx on public.posts(event_id) where event_id is not null;

create or replace function public.event_when(t timestamptz) returns text
language sql stable set search_path = public as $$
  select (array['dimanche','lundi','mardi','mercredi','jeudi','vendredi','samedi'])[extract(dow from t at time zone 'Africa/Abidjan')::int + 1]
    || ' ' || extract(day from t at time zone 'Africa/Abidjan')::int
    || ' ' || (array['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'])[extract(month from t at time zone 'Africa/Abidjan')::int]
    || ' à ' || to_char(t at time zone 'Africa/Abidjan', 'HH24"h"MI');
$$;

create or replace function public.on_event_before() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if tg_op = 'INSERT' and new.starts_at < now() - interval '1 hour' then raise exception 'FC: La date de l''événement est déjà passée.'; end if;
  if tg_op = 'UPDATE' and new.starts_at is distinct from old.starts_at then new.reminded := false; end if;
  if tg_op = 'INSERT' then new.reminded := false; end if;
  return new;
end $$;
drop trigger if exists trg_event_before on public.events;
create trigger trg_event_before before insert or update on public.events for each row execute function public.on_event_before();

create or replace function public.on_event_after() returns trigger
language plpgsql security definer set search_path = public as $$
declare v_txt text;
begin
  if tg_op = 'DELETE' then
    perform public.notify(a.user_id, 'event', 'L''événement « ' || old.title || ' » prévu le ' || public.event_when(old.starts_at) || ' a été annulé.', 'events')
      from public.event_attendees a where a.event_id = old.id and a.user_id <> old.author and old.starts_at > now();
    return old;
  end if;
  v_txt := new.title || case when new.description <> '' then E'\n\n' || new.description else '' end;
  if tg_op = 'INSERT' then
    insert into public.posts(author, kind, text, image_url, event_id) values (new.author, 'Événement', v_txt, new.image_url, new.id);
  else
    update public.posts set text = v_txt, image_url = new.image_url where event_id = new.id;
    if new.starts_at is distinct from old.starts_at or new.place is distinct from old.place or new.city is distinct from old.city or new.mode is distinct from old.mode then
      perform public.notify(a.user_id, 'event', 'L''événement « ' || new.title || ' » a changé : ' || public.event_when(new.starts_at)
        || case when new.mode = 'online' then ', en ligne.' else ', ' || concat_ws(', ', nullif(new.place, ''), nullif(new.city, '')) || '.' end, 'event:' || new.id)
        from public.event_attendees a where a.event_id = new.id and a.user_id <> new.author;
    end if;
  end if;
  return new;
end $$;
drop trigger if exists trg_event_after on public.events;
create trigger trg_event_after after insert or update on public.events for each row execute function public.on_event_after();
drop trigger if exists trg_event_delete on public.events;
create trigger trg_event_delete before delete on public.events for each row execute function public.on_event_after();

create or replace function public.on_event_attend() returns trigger
language plpgsql security definer set search_path = public as $$
declare e public.events%rowtype; v_n int;
begin
  select * into e from public.events where id = new.event_id for update;
  if e.id is null then raise exception 'FC: Cet événement n''existe plus.'; end if;
  if coalesce(e.ends_at, e.starts_at) < now() then raise exception 'FC: Cet événement est déjà passé.'; end if;
  if e.capacity is not null then
    select count(*) into v_n from public.event_attendees where event_id = new.event_id;
    if v_n >= e.capacity then raise exception 'FC: Cet événement est complet.'; end if;
  end if;
  if e.author <> new.user_id then
    perform public.notify(e.author, 'event', public.full_name(new.user_id) || ' participe à votre événement « ' || e.title || ' ».', 'event:' || e.id);
  end if;
  return new;
end $$;
drop trigger if exists trg_event_attend on public.event_attendees;
create trigger trg_event_attend before insert on public.event_attendees for each row execute function public.on_event_attend();

-- Rappel sur le téléphone la veille (tous les jours à 18h, heure d'Abidjan)
create or replace function public.event_reminders() returns void
language plpgsql security definer set search_path = public as $$
declare e record;
begin
  for e in select * from public.events where not reminded and (starts_at at time zone 'Africa/Abidjan')::date = (now() at time zone 'Africa/Abidjan')::date + 1 loop
    perform public.notify(u.uid, 'event', 'Rappel : « ' || e.title || ' », demain à ' || to_char(e.starts_at at time zone 'Africa/Abidjan', 'HH24"h"MI')
      || case when e.mode = 'online' then ', en ligne.' else coalesce(', ' || nullif(concat_ws(', ', nullif(e.place, ''), nullif(e.city, '')), ''), '') || '.' end, 'event:' || e.id)
      from (select user_id as uid from public.event_attendees where event_id = e.id union select e.author) u;
    update public.events set reminded = true where id = e.id;
  end loop;
end $$;
revoke execute on function public.event_reminders() from public, anon, authenticated;

create or replace function public.on_notification_push() returns trigger
language plpgsql security definer set search_path = public as $$
declare v_title text; v_url text;
begin
  v_title := case new.kind
    when 'admin' then 'Force Chrétienne'
    when 'person' then 'Mon réseau'
    when 'comment' then 'Nouveau commentaire'
    when 'like' then 'J''aime'
    when 'job' then 'Opportunités'
    when 'event' then 'Événements'
    when 'joyau' then 'Joyau'
    else 'Force Chrétienne' end;
  v_url := case when new.kind = 'joyau' then '/joyau?open=' else '/?open=' end || coalesce(nullif(new.link, ''), 'notifs');
  perform public.enqueue_push(new.user_id, v_title, new.text, v_url, new.id::text);
  return new;
end $$;

create extension if not exists pg_cron;
select cron.unschedule('fc-event-reminders') where exists (select 1 from cron.job where jobname = 'fc-event-reminders');
select cron.schedule('fc-event-reminders', '0 18 * * *', 'select public.event_reminders()');

-- 31. Cadrage de la photo de couverture (« x y zoom », positions en %)
alter table public.profiles add column if not exists cover_pos text not null default '';

-- Fin. Vérification : la requête suivante doit afficher les deux e-mails administrateurs.
select email as administrateurs from public.admin_emails;
