# Force Chrétienne + Joyau — notes de maintenance (ZEMA Technologies)

Application web mobile (PWA) : Force Chrétienne (réseau social des professionnels chrétiens) avec Joyau (marketplace) intégré.

## En ligne
- Site : https://force-chretienne.vercel.app (Vercel, projet `force-chretienne`, déploiement automatique à chaque commit sur `main`, preset « Other », sans compilation)
- Base : Supabase, projet `clfipjzoyuemaonphjmm` (URL et clé publique dans `config.js`)
- Administrateurs : direction@zematechnologies.com, forcechretienne@proton.me (table `admin_emails`)

## Joyau en application séparée
- Lien direct : https://force-chretienne.vercel.app/joyau (page `joyau.html`, réécriture dans `vercel.json`), installable à part (manifeste `manifest-joyau.webmanifest`, icônes `joyau-*.png`). Le code est le même que l'application : `window.FC_MODE = "joyau"` active le mode boutique seule.
- Liens de partage : produit `/joyau?p=<id>`, boutique `/joyau?s=<id>` (fonctionnent aussi avec `/?p=` dans Force Chrétienne).

## Notifications sur téléphone (Web Push)
- Fonction Supabase `push` (source : `supabase_push_function.ts`, vérification JWT désactivée, elle ne traite que les éléments réels de la file).
- Tables `push_subscriptions` (appareils), `push_queue` (file d'envoi), `push_secrets` (clés VAPID créées automatiquement au premier appel). Déclencheurs : notifications, messages, j'aime, demandes à valider pour les admins.
- Liens d'ouverture : `/?open=notifs|admin|network|home|opps|chat:<id>|profile:<id>`.

## Joyau ouvert à tous (vendeurs)
- N'importe qui peut créer un compte vendeur Joyau (bouton « Vendre ») sans adhérer à Force Chrétienne : profiles.account_type = 'seller'.
- Chaque nouvelle boutique est « en attente » (shops.status = pending) : l'administrateur la valide une seule fois (Espace admin → Boutiques). Ensuite chaque produit est publié instantanément.
- Badge « Membre vérifié Force Chrétienne » (shops.verified) si le propriétaire est membre validé ; sinon « Vendeur Joyau ».
- Bouton « Signaler » sur les annonces et boutiques (table reports) ; l'admin peut suspendre une boutique.
- Un vendeur peut demander à rejoindre Force Chrétienne depuis sa boutique (carte de membre, validation admin).

## Version ordinateur
- Au-dessus de 1024 px de large, l'application passe en mise en page ordinateur (src__desk.js + bloc « VERSION ORDINATEUR » à la fin de src__app.css). En dessous, la version mobile est strictement inchangée.
- Force Chrétienne : barre de navigation en haut, fil sur 3 colonnes, messagerie en 2 panneaux, fenêtres centrées. Joyau : grande recherche, bannières larges avec flèches, 5 annonces par ligne, fiche produit sur 2 colonnes, pied de page.

## Joyau sans mention de Force Chrétienne
- Dans l'application Joyau seule (/joyau, window.FC_MODE = "joyau"), aucune mention de Force Chrétienne : textes adaptés (JOYAU_MODE), badge « Vendeur vérifié », contact « service client Joyau », notifications avec le logo Joyau qui ouvrent /joyau.
- Dans Force Chrétienne, l'onglet Joyau reste comme avant.
- À faire plus tard : une adresse web propre à Joyau.

## Joyau : produits et services
- Deux types d'espaces vendeur : boutique (shops.kind = 'boutique', produits) et espace prestataire (shops.kind = 'services', services). Un vendeur peut avoir les deux.
- Un service : tarif « à partir de », fixe ou « sur devis » (products.price_mode), zone, délai. Pas de photo : un visuel aux couleurs de Joyau avec le métier (ServiceVisual). Bouton « Demander un devis sur WhatsApp ».
- Rubrique « Prestations de services » séparée dans Joyau, avec tri par métier (SERVICE_CATS).

## Joyau : fiches techniques par catégorie
- CAT_SPECS (src__joyau.js) définit pour chaque catégorie les champs demandés (products.specs), les choix proposés à l'acheteur et l'action : Commander, Demander une visite (Immobilier), Contacter le vendeur (Auto & Moto).
- Jusqu'à 5 photos par produit (photo_url + products.photos), stock facultatif (products.stock : vide = non suivi, 0 = rupture / vendu).
- Filtres dans chaque catégorie : prix, marque, état, taille, type de bien, commune, carburant, disponibilité, tri par prix.

## Joyau : espace immobilier
- Troisième type d'espace vendeur : shops.kind = 'immobilier' (annonces products.kind = 'immobilier'), validé une fois par l'administrateur.
- 5 rubriques (products.cat) : Maisons à louer, Maisons à vendre, Hôtels, Résidences meublées, Terrains. Champs, prix (« / mois », « / nuit », « à partir de », « / m² ») et action (visite, réservation, visite ou documents) dans CAT_SPECS.
- Jusqu'à 10 photos par bien. Rubrique « Immobilier » dans Joyau avec un onglet par type et des filtres adaptés.

## Joyau : mises en avant payantes
- Deux bannières gérées par l'administrateur (Espace admin → Mises en avant) : « Le top des ventes » (après « Explorer les univers ») et « Recommandé pour vous » (avant « Acheter en 3 gestes »). 5 articles maximum chacune (table featured), ordre réglable, date de fin de la période payée.
- Un article expiré, masqué, supprimé ou en rupture n'apparaît plus ; une bannière vide est masquée.

## Fichiers
- **Sources à modifier** : `src__core.js` (socle, cache, icônes, composants), `src__auth.js` (comptes, inscription, adhésion), `src__social.js` (fil, réseau, profils, messagerie, notifications), `src__opps.js` (emplois, services, affaires), `src__joyau.js` (marketplace, boutiques), `src__main.js` (profil, admin, navigation, installation), `src__app.css` (styles), `tpl__index.html`, `tpl__joyau.html`, `tpl__sw.js`, `img__*.svg` (illustrations).
- **Fichiers générés** (ne pas modifier à la main) : `app.js`, `app.css`, `index.html`, `joyau.html`, `sw.js` → produits par `python3 build.py`.
- **Fixes** : `config.js`, `manifest.webmanifest`, icônes PNG, bibliothèques `preact.umd.js`, `hooks.umd.js`, `htm.umd.js`, `supabase.js` (supabase-js 2.117.0).
- `schema.sql` : structure complète de la base (rejouable sans perte de données). Toute modification de la base doit aussi y être ajoutée.
- `test__mock.js` : faux client Supabase pour tester l'interface hors ligne.

## Technique
Preact 10.19.3 + htm 3.1.1 (sans compilation), Supabase (auth e-mail + mot de passe, RLS, Storage : avatars, cards (privé), posts, products, deals, cvs (privé), Realtime sur messages et notifications).
Couleurs : Force Chrétienne = blanc, gris anthracite #23262D, or brillant ; Joyau = bleu roi #1F3FC4 / #1D4ED8, rouge #D62839, jaune #FFC93C.

## Procédure de mise à jour
1. Modifier les sources, puis `python3 build.py`.
2. Déposer les fichiers modifiés sur GitHub (Add file → Upload files → Commit) : Vercel publie automatiquement.
3. Si la base change : exécuter le SQL dans Supabase (SQL Editor) et l'ajouter à `schema.sql`.

## À faire avant le lancement public
- Réactiver « Confirm email » (Supabase → Authentication → Sign In / Providers) après avoir branché un SMTP (OVH ou Resend).
- Brancher le nom de domaine (Vercel → Domains) et mettre à jour Site URL / Redirect URLs dans Supabase.
- Passer Supabase en plan Pro au lancement (le plan gratuit se met en pause après une semaine d'inactivité).

## Bannières de la page d'accueil Joyau (section 20)
- Table `banners` : `slot` = `hero` (bannière principale, en haut) ou `promo` (bannière publicitaire « Le goût du pays… », après « Dernières annonces »).
- Gestion : Espace administrateur → onglet **Bannières** : ajouter une diapositive (image, étiquette, titre, texte, couleur, lien vers une catégorie / un article / « Ouvrir ma boutique », date de fin), modifier, masquer, monter/descendre, supprimer.
- Une bannière sans diapositive en ligne disparaît de la page. Si la table est inaccessible, les bannières d'origine s'affichent.
- « Le top des ventes » et « Recommandé pour vous » restent gérés dans le même onglet (table `featured`).

## Vendeurs Joyau sans e-mail (section 21 + fonction `joyau-auth`)
- À l'inscription vendeur, l'e-mail est facultatif. Sans e-mail, le compte est créé par la fonction Supabase `joyau-auth` (fichier `joyau-auth-function.ts`, déployée sans « Verify JWT ») avec une adresse interne `<numéro>@joyau.invalid`, jamais utilisée pour écrire.
- Connexion : « E-mail ou numéro WhatsApp » + mot de passe.
- Mot de passe oublié sans e-mail : le vendeur saisit son numéro → l'administrateur reçoit une notification → Espace administrateur → Comptes → « Nouveau mot de passe » → envoi sur WhatsApp.
- Numéro d'appel : `profiles.tel` (inscription) et `shops.tel` (formulaire de boutique) ; bouton « Appeler » sur la boutique et les annonces quand il est renseigné.

## Prestations de services : photos
- Jusqu'à 5 photos facultatives par service (réalisations). Sans photo, le visuel du métier s'affiche.

## Rubrique Mode (genre puis type)
- Genre : Femme, Homme, Enfant. Type : Vêtements, Tenues traditionnelles, Chaussures, Sacs & maroquinerie, Accessoires, Pagnes & tissus, Sport (5 premiers pour Enfant).
- Stockés dans products.specs (genre, tmode) : aucune modification de la base. Obligatoires à la publication dans Mode ; les tailles proposées s'adaptent au type.
- Les anciennes annonces Mode sans genre restent visibles dans « Toute la mode ».

## Barre du bas Force Chrétienne (déc. 2026)
- Au centre : « + Publier » (cadre doré). Joyau s'ouvre par le bouton flottant jaune (logo Joyau). Le fil d'actualité n'affiche plus d'articles Joyau.

## Modifier ses publications (déc. 2026)
- Fil : crayon sur ses propres publications. Opportunités : « Modifier » sur ses offres d'emploi, services et affaires.
- Une offre d'emploi en ligne modifiée par un membre repasse en validation (trigger jobs_guard) ; l'administrateur est notifié.

## Commentaires, candidatures, fermeture d'espace (section 22)
- Commentaires : l'auteur peut modifier (mention « modifié ») et supprimer ; l'administrateur peut supprimer.
- Candidatures : retrait possible par le candidat.
- Joyau : « Fermer ma boutique / mon espace » dans le formulaire de modification (supprime l'espace et ses annonces).

## Opportunités par type (section 23)
- jobs.details, services.details/photos, deals.details/photos (jsonb / text[]).
- Emplois : secteur, temps de travail, niveau, expérience, postes, date limite (candidatures closes après), profil, mode de candidature (application / e-mail / téléphone).
- Services : domaine (liste), tarif (à partir de / fixe / sur devis), intervention, disponibilité, expérience, 5 photos.
- Affaires : champs propres à Immobilier, Véhicule, Matériel, Partenariat (OF / DEAL_F dans src__opps.js), 5 photos, fiche détaillée, filtres.

## Candidature détaillée (section 24)
- applications.details (coordonnées, situation, expérience, diplôme, compétences, langues, permis, disponibilité, prétentions), letter_path, photo_path.
- CV obligatoire en PDF ou photo ; lettre et photo professionnelle facultatives (bucket privé cvs, lisible par l'auteur de l'offre).
- Repère « Correspond au niveau demandé » si diplôme et expérience atteignent ceux de l'offre.

## Profil et bouton retour (déc. 2026)
- Profil : âge retiré ; « Domaine d'activité » (colonne secteur) obligatoire à l'inscription et à la modification ; entreprise / administration affichée sur le profil.
- Bouton retour du téléphone : ferme la fenêtre ouverte, puis revient à l'accueil ; ne quitte jamais l'application (pages tampon rechargées à chaque toucher : armBack / onHardBack dans src__core.js). Encadré « Complétez votre profil » sur le fil tant que le domaine n'est pas renseigné.

## CV du profil (section 25)
- profiles.cv_path / cv_at : CV (PDF ou photo) ajouté dans « Modifier mon profil », visible par tous les membres validés (bouton « Voir le CV »), joint automatiquement aux candidatures (ou remplacé pour une offre).

## CV et lettre : Word, PDF ou image
- DocUpload / uploadDoc (src__core.js) : .doc, .docx, .pdf ou image (compressée) ; 6 Mo max. Utilisé pour le CV du profil, le CV et la lettre des candidatures.

## Photo de couverture (section 26)
- profiles.cover_url (bucket public avatars). « Ajouter une couverture / Changer / retirer » en haut de « Mon profil » ; affichée sur tous les profils et dans la colonne de gauche sur ordinateur.

## Emplois : Annonces · Recruteurs · Candidats (section 27)
- Offres d'emploi en ligne dès la publication (plus de validation ; l'administrateur peut retirer). Table seekers : annonces des candidats (poste recherché, domaine, expérience, diplôme, contrat, disponibilité, CV), visibles par les membres, sans validation.
- Onglet Annonces : offres et candidats mêlés, filtres Tout / Offres d'emploi / Candidats disponibles + contrat. Recruteurs : formulaire d'offre + mes offres. Candidats : formulaire d'annonce + mes annonces.

## CV retiré du profil (section 28)
- Plus de rubrique « Mon CV » ni de « Voir le CV » sur les profils : le CV (Word, PDF ou image) est chargé à chaque candidature et à chaque annonce de candidat. Les CV de profil existants ont été détachés ; les candidatures déjà envoyées gardent leur CV.

## Bannières Joyau en plein écran (section 29)
- banners.layout (full / cadre) et banners.focus (left / center / right). Plein écran : la photo couvre la bannière, dégradé de la couleur choisie côté texte. Réglables dans Espace administrateur → Bannières.

## Domaines (décembre 2026)
- www.forcechretienne.com → Force Chrétienne ; www.joyau-ci.com → Joyau (servi à la racine « / »). Les domaines nus redirigent vers www (Vercel). DNS chez OVH : @ A 216.198.79.1, www CNAME vers Vercel.
- vercel.json utilise « routes » : sur l'hôte joyau-ci.com, « / » sert joyau.html. /joyau reste valable partout (force-chretienne.vercel.app/joyau marche toujours).
- src__core.js : JOYAU_HOST, FC_HOST, JOYAU_HOME, joyauLink() (liens de partage → https://www.joyau-ci.com/?p=… / ?s=…), goFC() renvoie vers www.forcechretienne.com depuis Joyau.
- joyau.html choisit manifest-joyau-ci.webmanifest (scope « / ») sur joyau-ci.com. sw.js : isJ() considère tout l'hôte joyau-ci.com comme Joyau.
- Supabase → Authentication → URL Configuration : ajouter les deux domaines dans Redirect URLs.

## Joyau : pages partageables et Google (décembre 2026)
- Liens de partage : https://www.joyau-ci.com/p/<nom>-<8 premiers caractères de l'id> (annonce) et /s/<nom>-<id8> (boutique). pLink()/sLink() dans src__core.js. Les anciens liens ?p= / ?s= marchent toujours.
- api/joyau-page.js (fonction Vercel) : lit l'annonce dans Supabase (clé publique), renvoie joyau.html avec titre, description, photo (og:image), données Google (JSON-LD) et window.FC_OPEN ; openFromUrl() ouvre alors l'annonce et remet l'adresse sur « / ».
- api/joyau-sitemap.js → /sitemap.xml ; robots-joyau.txt servi comme robots.txt sur www.joyau-ci.com.
- Facultatif : déclarer www.joyau-ci.com dans Google Search Console (vérification par enregistrement TXT chez OVH) et y soumettre le sitemap pour accélérer l'indexation.

## Force Chrétienne : agenda des événements (décembre 2026)
- Tables events et event_attendees (schema.sql section 30). Opportunités → onglet « Événements » (À venir / Mes événements, filtres type et ville). Le bouton « Événement » de l'accueil ouvre EventForm.
- Chaque événement crée une publication liée dans le fil (posts.event_id, triggers trg_event_after) ; modifier/supprimer se fait depuis l'événement.
- Participation : bouton « Je participe » (places limitées vérifiées par trg_event_attend), l'organisateur est notifié et voit la liste. Changement de date/lieu ou annulation → notification aux participants.
- Rappel la veille : pg_cron, tâche « fc-event-reminders » tous les jours à 18h (heure d'Abidjan = UTC), fonction public.event_reminders().
- Publication ouverte à tous les membres validés, sans validation préalable ; l'administrateur peut supprimer un événement.

## Photo de couverture ajustable (décembre 2026)
- profiles.cover_pos = « x y zoom » (x, y en % pour object-position, zoom de 1 à 3). Composant Cover (src__core.js) : bouton « Ajuster », glisser la photo, curseur de zoom, Enregistrer / Annuler. Après l'ajout d'une nouvelle photo, le mode réglage s'ouvre tout seul.
