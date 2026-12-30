"use strict";
const IMG = {"attieke": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyMDAgMjAwIj48ZWxsaXBzZSBjeD0iMTAwIiBjeT0iMTIyIiByeD0iODQiIHJ5PSI0NCIgZmlsbD0iI0U5RUNFRiIvPjxlbGxpcHNlIGN4PSIxMDAiIGN5PSIxMTYiIHJ4PSI3MiIgcnk9IjM2IiBmaWxsPSIjZmZmIi8+PHBhdGggZD0iTTQwIDExOCBRNjAgODQgMTAwIDkwIFExMjAgOTYgMTEyIDEyNCBROTAgMTQwIDU0IDEzMiBaIiBmaWxsPSIjRkZGM0JGIi8+PGcgZmlsbD0iI0Y1RDc2RSI+PGNpcmNsZSBjeD0iNjIiIGN5PSIxMTAiIHI9IjIuNSIvPjxjaXJjbGUgY3g9IjcyIiBjeT0iMTA0IiByPSIyLjUiLz48Y2lyY2xlIGN4PSI4MCIgY3k9IjExNCIgcj0iMi41Ii8+PGNpcmNsZSBjeD0iOTAiIGN5PSIxMDQiIHI9IjIuNSIvPjxjaXJjbGUgY3g9Ijk2IiBjeT0iMTE4IiByPSIyLjUiLz48Y2lyY2xlIGN4PSI2OCIgY3k9IjEyMiIgcj0iMi41Ii8+PGNpcmNsZSBjeD0iODQiIGN5PSIxMjYiIHI9IjIuNSIvPjxjaXJjbGUgY3g9IjEwMCIgY3k9IjEwOCIgcj0iMi41Ii8+PC9nPjxwYXRoIGQ9Ik0xMDggMTA4IFExMzIgODggMTYwIDEwNCBMMTcyIDk2IEwxNjggMTEyIEwxNzQgMTI2IEwxNjAgMTE4IFExMzQgMTMyIDEwOCAxMDggWiIgZmlsbD0iI0MyNDEwQyIvPjxjaXJjbGUgY3g9IjEyNCIgY3k9IjEwNiIgcj0iMyIgZmlsbD0iIzFCMUYyQSIvPjxwYXRoIGQ9Ik0xMzQgMTAwIFExNDAgMTEwIDEzNCAxMjAgTTE0NCAxMDAgUTE1MCAxMTAgMTQ0IDEyMCIgc3Ryb2tlPSIjN0MyRDEyIiBzdHJva2Utd2lkdGg9IjIiIGZpbGw9Im5vbmUiLz48ZyBmaWxsPSIjRTAzMTMxIj48Y2lyY2xlIGN4PSI3MCIgY3k9IjE0MCIgcj0iNiIvPjxjaXJjbGUgY3g9Ijg0IiBjeT0iMTQ0IiByPSI1Ii8+PC9nPjxwYXRoIGQ9Ik0xMTggMTM2IEwxNDYgMTMyIiBzdHJva2U9IiMyRjlFNDQiIHN0cm9rZS13aWR0aD0iNSIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+PC9zdmc+Cg==", "basket": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyMDAgMjAwIj48cGF0aCBkPSJNMzAgMTIwIFEzNCA5MiA2MiA4OCBMOTYgODAgUTExMiA2MCAxMzIgNzAgTDE2MCA5NiBRMTc2IDEwNCAxNzQgMTI0IEwxNzQgMTM2IEwzMCAxMzYgWiIgZmlsbD0iI0Y4RjlGQSIgc3Ryb2tlPSIjMUIxRjJBIiBzdHJva2Utd2lkdGg9IjQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiLz48cGF0aCBkPSJNMjYgMTM2IEwxNzggMTM2IEwxNzggMTQ4IFExNzggMTU0IDE3MiAxNTQgTDMyIDE1NCBRMjYgMTU0IDI2IDE0OCBaIiBmaWxsPSIjRTAzMTMxIi8+PHBhdGggZD0iTTYwIDEwNiBRMTAwIDEwMCAxNTAgMTEyIiBmaWxsPSJub25lIiBzdHJva2U9IiNFMDMxMzEiIHN0cm9rZS13aWR0aD0iNiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+PGcgc3Ryb2tlPSIjMUIxRjJBIiBzdHJva2Utd2lkdGg9IjMiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCI+PHBhdGggZD0iTTEwNiA4NCBMMTE0IDk2Ii8+PHBhdGggZD0iTTExNiA3OCBMMTI0IDkwIi8+PC9nPjwvc3ZnPgo=", "bissap": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyMDAgMjAwIj48cmVjdCB4PSI4NiIgeT0iMTgiIHdpZHRoPSIyOCIgaGVpZ2h0PSIxNCIgcng9IjMiIGZpbGw9IiMyQjhBM0UiLz48cGF0aCBkPSJNODggMzIgTDExMiAzMiBMMTEyIDU2IFExMzYgNjYgMTM2IDkyIEwxMzYgMTY4IFExMzYgMTgwIDEyNCAxODAgTDc2IDE4MCBRNjQgMTgwIDY0IDE2OCBMNjQgOTIgUTY0IDY2IDg4IDU2IFoiIGZpbGw9IiM5QzFDM0IiLz48cmVjdCB4PSI2NCIgeT0iMTA0IiB3aWR0aD0iNzIiIGhlaWdodD0iNDQiIGZpbGw9IiNGRkY1RjUiLz48cGF0aCBkPSJNMTAwIDExMiBRMTEyIDEyMCAxMDAgMTMyIFE4OCAxMjAgMTAwIDExMiBaIiBmaWxsPSIjQzIyNTVDIi8+PHBhdGggZD0iTTg0IDEyNiBROTYgMTIyIDEwMCAxMzIgUTkwIDE0MCA4NCAxMjYgWiBNMTE2IDEyNiBRMTA0IDEyMiAxMDAgMTMyIFExMTAgMTQwIDExNiAxMjYgWiIgZmlsbD0iI0U2NDk4MCIvPjxwYXRoIGQ9Ik03NiA3MCBRNzIgOTAgNzQgMTYwIiBzdHJva2U9IiNmZmYiIHN0cm9rZS13aWR0aD0iNCIgb3BhY2l0eT0iLjM1IiBmaWxsPSJub25lIiBzdHJva2UtbGluZWNhcD0icm91bmQiLz48L3N2Zz4K", "blender": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyMDAgMjAwIj48cGF0aCBkPSJNNjYgMzAgTDEzNCAzMCBMMTI2IDEyMCBMNzQgMTIwIFoiIGZpbGw9IiNEMEVCRkYiIHN0cm9rZT0iIzFCMUYyQSIgc3Ryb2tlLXdpZHRoPSI0IiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+PHBhdGggZD0iTTcyIDc2IEwxMjggNzYgTDEyNiAxMjAgTDc0IDEyMCBaIiBmaWxsPSIjRkY5MjJCIiBvcGFjaXR5PSIuODUiLz48cmVjdCB4PSI2MCIgeT0iMjIiIHdpZHRoPSI4MCIgaGVpZ2h0PSIxMiIgcng9IjQiIGZpbGw9IiMxQjFGMkEiLz48cGF0aCBkPSJNMTM0IDQ2IFExNTQgNTAgMTUwIDcyIFExNDYgOTIgMTMwIDk0IiBmaWxsPSJub25lIiBzdHJva2U9IiMxQjFGMkEiIHN0cm9rZS13aWR0aD0iNiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+PHBhdGggZD0iTTY4IDEyMCBMMTMyIDEyMCBMMTQwIDE3MiBRMTQwIDE3OCAxMzQgMTc4IEw2NiAxNzggUTYwIDE3OCA2MCAxNzIgWiIgZmlsbD0iIzM0M0E0MCIvPjxjaXJjbGUgY3g9IjEwMCIgY3k9IjE1MCIgcj0iMTAiIGZpbGw9IiNBREI1QkQiLz48Y2lyY2xlIGN4PSIxMDAiIGN5PSIxNTAiIHI9IjQiIGZpbGw9IiMzNDNBNDAiLz48L3N2Zz4K", "collier": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyMDAgMjAwIj48cGF0aCBkPSJNNDAgNDAgUTEwMCAxNTAgMTYwIDQwIiBmaWxsPSJub25lIiBzdHJva2U9IiNCODg5MkIiIHN0cm9rZS13aWR0aD0iNSIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+PHBhdGggZD0iTTUyIDQyIFExMDAgMTM1IDE0OCA0MiIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjRDlCNDVBIiBzdHJva2Utd2lkdGg9IjIiIHN0cm9rZS1kYXNoYXJyYXk9IjIgNiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+PGNpcmNsZSBjeD0iMTAwIiBjeT0iMTEyIiByPSI1IiBmaWxsPSIjQjg4OTJCIi8+PHBhdGggZD0iTTEwMCAxMTggTDExOCAxMzggTDEwMCAxNzAgTDgyIDEzOCBaIiBmaWxsPSIjMTI3QTVDIi8+PHBhdGggZD0iTTEwMCAxMTggTDExOCAxMzggTDEwMCAxNDUgTDgyIDEzOCBaIiBmaWxsPSIjMUZBMzdDIi8+PHBhdGggZD0iTTEwMCAxNDUgTDEwMCAxNzAiIHN0cm9rZT0iIzBCNUE0MyIgc3Ryb2tlLXdpZHRoPSIxLjUiLz48cGF0aCBkPSJNOTIgMTI4IEw5NiAxMjQiIHN0cm9rZT0iI2ZmZiIgc3Ryb2tlLXdpZHRoPSIzIiBzdHJva2UtbGluZWNhcD0icm91bmQiIG9wYWNpdHk9Ii43Ii8+PC9zdmc+Cg==", "faniko": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyMDAgMjAwIj48cGF0aCBkPSJNMjQgMTA0IEgxNzYgTDE2MCAxNjggUTE1OCAxNzYgMTUwIDE3NiBINTAgUTQyIDE3NiA0MCAxNjggWiIgZmlsbD0iIzFGM0ZDNCIvPjxlbGxpcHNlIGN4PSIxMDAiIGN5PSIxMDQiIHJ4PSI3NiIgcnk9IjE0IiBmaWxsPSIjMzhCREY4Ii8+PHBhdGggZD0iTTYwIDEwMCBRNzAgNzAgOTYgNzggUTEwOCA2MCAxMzAgNzQgUTE1MCA3MiAxNDYgOTgiIGZpbGw9IiNGRkZGRkYiIHN0cm9rZT0iI0FEQjVCRCIgc3Ryb2tlLXdpZHRoPSIzIi8+PHBhdGggZD0iTTcwIDk4IFE4MCA4NiA5NiA5MiIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjRDYyODM5IiBzdHJva2Utd2lkdGg9IjgiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPjxwYXRoIGQ9Ik0xMTAgOTYgUTEyMiA4NCAxMzggOTIiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI0ZGQzkzQyIgc3Ryb2tlLXdpZHRoPSI4IiBzdHJva2UtbGluZWNhcD0icm91bmQiLz48ZyBmaWxsPSIjRTBGNEZFIiBzdHJva2U9IiM3REQzRkMiIHN0cm9rZS13aWR0aD0iMiI+PGNpcmNsZSBjeD0iNTQiIGN5PSI2NiIgcj0iOSIvPjxjaXJjbGUgY3g9IjE1MCIgY3k9IjUyIiByPSIxMiIvPjxjaXJjbGUgY3g9IjEyMiIgY3k9IjQwIiByPSI3Ii8+PGNpcmNsZSBjeD0iNzIiIGN5PSI0MCIgcj0iNiIvPjwvZz48L3N2Zz4K", "ferronnerie": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyMDAgMjAwIj48cmVjdCB4PSIyMCIgeT0iNDAiIHdpZHRoPSIxNCIgaGVpZ2h0PSIxNDAiIGZpbGw9IiMzNDNBNDAiLz48cmVjdCB4PSIxNjYiIHk9IjQwIiB3aWR0aD0iMTQiIGhlaWdodD0iMTQwIiBmaWxsPSIjMzQzQTQwIi8+PHJlY3QgeD0iMzQiIHk9IjYwIiB3aWR0aD0iMTMyIiBoZWlnaHQ9IjgiIGZpbGw9IiMzNDNBNDAiLz48cmVjdCB4PSIzNCIgeT0iMTYwIiB3aWR0aD0iMTMyIiBoZWlnaHQ9IjgiIGZpbGw9IiMzNDNBNDAiLz48ZyBmaWxsPSIjMzQzQTQwIj48cmVjdCB4PSI1MiIgeT0iNjgiIHdpZHRoPSI2IiBoZWlnaHQ9IjkyIi8+PHJlY3QgeD0iNzQiIHk9IjY4IiB3aWR0aD0iNiIgaGVpZ2h0PSI5MiIvPjxyZWN0IHg9Ijk2IiB5PSI2OCIgd2lkdGg9IjYiIGhlaWdodD0iOTIiLz48cmVjdCB4PSIxMTgiIHk9IjY4IiB3aWR0aD0iNiIgaGVpZ2h0PSI5MiIvPjxyZWN0IHg9IjE0MCIgeT0iNjgiIHdpZHRoPSI2IiBoZWlnaHQ9IjkyIi8+PC9nPjxnIGZpbGw9Im5vbmUiIHN0cm9rZT0iI0ZGQzkzQyIgc3Ryb2tlLXdpZHRoPSI1Ij48cGF0aCBkPSJNNTUgNjAgcTAgLTE4IDIyIC0xOCBxMjIgMCAyMiAxOCIvPjxwYXRoIGQ9Ik05OSA2MCBxMCAtMTggMjIgLTE4IHEyMiAwIDIyIDE4Ii8+PGNpcmNsZSBjeD0iNzciIGN5PSIxMTQiIHI9IjEwIi8+PGNpcmNsZSBjeD0iMTIxIiBjeT0iMTE0IiByPSIxMCIvPjwvZz48Y2lyY2xlIGN4PSIyNyIgY3k9IjM2IiByPSI4IiBmaWxsPSIjRDYyODM5Ii8+PGNpcmNsZSBjeD0iMTczIiBjeT0iMzYiIHI9IjgiIGZpbGw9IiNENjI4MzkiLz48L3N2Zz4K", "gateau": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyMDAgMjAwIj48ZWxsaXBzZSBjeD0iMTAwIiBjeT0iMTY2IiByeD0iNzgiIHJ5PSIxMiIgZmlsbD0iI0RFRTJFNiIvPjxyZWN0IHg9IjQwIiB5PSI5NiIgd2lkdGg9IjEyMCIgaGVpZ2h0PSI2NiIgcng9IjgiIGZpbGw9IiM4QjQ1MTMiLz48cmVjdCB4PSI0MCIgeT0iMTIwIiB3aWR0aD0iMTIwIiBoZWlnaHQ9IjEwIiBmaWxsPSIjRkZFOENDIi8+PHBhdGggZD0iTTQwIDEwNCBRNDAgOTAgNTQgOTAgTDE0NiA5MCBRMTYwIDkwIDE2MCAxMDQgTDE2MCAxMDggUTE1MCAxMTggMTQwIDEwOCBRMTMwIDExOCAxMjAgMTA4IFExMTAgMTE4IDEwMCAxMDggUTkwIDExOCA4MCAxMDggUTcwIDExOCA2MCAxMDggUTUwIDExOCA0MCAxMDggWiIgZmlsbD0iI0ZGRjBGNiIvPjxjaXJjbGUgY3g9IjEwMCIgY3k9Ijc2IiByPSIxMCIgZmlsbD0iI0UwMzEzMSIvPjxwYXRoIGQ9Ik0xMDAgNjYgUTEwNCA1NiAxMTIgNTYiIHN0cm9rZT0iIzJGOUU0NCIgc3Ryb2tlLXdpZHRoPSIzIiBmaWxsPSJub25lIi8+PGcgZmlsbD0iI0ZGRDQzQiI+PGNpcmNsZSBjeD0iNjAiIGN5PSIxNDYiIHI9IjMiLz48Y2lyY2xlIGN4PSI5MCIgY3k9IjE0OCIgcj0iMyIvPjxjaXJjbGUgY3g9IjEyMCIgY3k9IjE0NiIgcj0iMyIvPjxjaXJjbGUgY3g9IjE0NiIgY3k9IjE0OCIgcj0iMyIvPjwvZz48L3N2Zz4K", "hotel": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyMDAgMjAwIj48cmVjdCB4PSI0MCIgeT0iNDAiIHdpZHRoPSIxMjAiIGhlaWdodD0iMTQwIiByeD0iNiIgZmlsbD0iIzBFQTVFOSIvPjxyZWN0IHg9IjM0IiB5PSIzMCIgd2lkdGg9IjEzMiIgaGVpZ2h0PSIxOCIgcng9IjQiIGZpbGw9IiNENjI4MzkiLz48dGV4dCB4PSIxMDAiIHk9IjQ0IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LWZhbWlseT0iQXJpYWwsIHNhbnMtc2VyaWYiIGZvbnQtd2VpZ2h0PSI3MDAiIGZvbnQtc2l6ZT0iMTQiIGZpbGw9IiNGRkZGRkYiPkjDlFRFTDwvdGV4dD48ZyBmaWxsPSIjRTBGNEZFIj48cmVjdCB4PSI1NiIgeT0iNjIiIHdpZHRoPSIyMCIgaGVpZ2h0PSIxOCIgcng9IjIiLz48cmVjdCB4PSI5MCIgeT0iNjIiIHdpZHRoPSIyMCIgaGVpZ2h0PSIxOCIgcng9IjIiLz48cmVjdCB4PSIxMjQiIHk9IjYyIiB3aWR0aD0iMjAiIGhlaWdodD0iMTgiIHJ4PSIyIi8+PHJlY3QgeD0iNTYiIHk9Ijk0IiB3aWR0aD0iMjAiIGhlaWdodD0iMTgiIHJ4PSIyIi8+PHJlY3QgeD0iOTAiIHk9Ijk0IiB3aWR0aD0iMjAiIGhlaWdodD0iMTgiIHJ4PSIyIi8+PHJlY3QgeD0iMTI0IiB5PSI5NCIgd2lkdGg9IjIwIiBoZWlnaHQ9IjE4IiByeD0iMiIvPjxyZWN0IHg9IjU2IiB5PSIxMjYiIHdpZHRoPSIyMCIgaGVpZ2h0PSIxOCIgcng9IjIiLz48cmVjdCB4PSIxMjQiIHk9IjEyNiIgd2lkdGg9IjIwIiBoZWlnaHQ9IjE4IiByeD0iMiIvPjwvZz48cmVjdCB4PSI4OCIgeT0iMTMyIiB3aWR0aD0iMjQiIGhlaWdodD0iNDgiIHJ4PSIzIiBmaWxsPSIjRkZDOTNDIi8+PHBhdGggZD0iTTc4IDEzMiBoNDQgbC02IC04IGgtMzIgeiIgZmlsbD0iI0Q2MjgzOSIvPjxjaXJjbGUgY3g9IjEwNiIgY3k9IjE1NyIgcj0iMiIgZmlsbD0iIzBCMUIzRiIvPjxyZWN0IHg9IjIwIiB5PSIxNzYiIHdpZHRoPSIxNjAiIGhlaWdodD0iNiIgcng9IjMiIGZpbGw9IiM3REQzRkMiLz48L3N2Zz4K", "immo": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyMDAgMjAwIj48cmVjdCB4PSIxNiIgeT0iMTY4IiB3aWR0aD0iMTY4IiBoZWlnaHQ9IjgiIHJ4PSI0IiBmaWxsPSIjN0REM0ZDIi8+PHBhdGggZD0iTTI0IDk2IEw3MiA1OCBMMTIwIDk2IFoiIGZpbGw9IiNENjI4MzkiLz48cmVjdCB4PSIzNCIgeT0iOTYiIHdpZHRoPSI3NiIgaGVpZ2h0PSI3MiIgZmlsbD0iI0ZGRjdFMCIvPjxyZWN0IHg9IjYwIiB5PSIxMjYiIHdpZHRoPSIyNCIgaGVpZ2h0PSI0MiIgcng9IjIiIGZpbGw9IiMwRUE1RTkiLz48cmVjdCB4PSI0MiIgeT0iMTA2IiB3aWR0aD0iMTQiIGhlaWdodD0iMTQiIHJ4PSIyIiBmaWxsPSIjN0REM0ZDIi8+PHJlY3QgeD0iOTAiIHk9IjEwNiIgd2lkdGg9IjE0IiBoZWlnaHQ9IjE0IiByeD0iMiIgZmlsbD0iIzdERDNGQyIvPjxyZWN0IHg9IjExOCIgeT0iMTA0IiB3aWR0aD0iNjIiIGhlaWdodD0iNjQiIHJ4PSI0IiBmaWxsPSIjMEVBNUU5Ii8+PHBhdGggZD0iTTExNCAxMDQgaDcwIGwtNiAtMTYgaC01OCB6IiBmaWxsPSIjRkZDOTNDIi8+PGcgc3Ryb2tlPSIjRkZGRkZGIiBzdHJva2Utd2lkdGg9IjMiPjxwYXRoIGQ9Ik0xMjYgMTA0IHYtMTQgTTE0MCAxMDQgdi0xNCBNMTU0IDEwNCB2LTE0IE0xNjggMTA0IHYtMTQiIHN0cm9rZT0iI0UwQTgwMCIvPjwvZz48cmVjdCB4PSIxMjgiIHk9IjEyMCIgd2lkdGg9IjQyIiBoZWlnaHQ9IjQ4IiByeD0iMiIgZmlsbD0iI0UwRjRGRSIvPjxwYXRoIGQ9Ik0xMjggMTMyIGg0MiBNMTI4IDE0NCBoNDIgTTEyOCAxNTYgaDQyIiBzdHJva2U9IiM3REQzRkMiIHN0cm9rZS13aWR0aD0iMiIvPjxyZWN0IHg9IjEzNCIgeT0iMjgiIHdpZHRoPSI0NCIgaGVpZ2h0PSIzMCIgcng9IjQiIGZpbGw9IiNGRkZGRkYiIHN0cm9rZT0iI0Q2MjgzOSIgc3Ryb2tlLXdpZHRoPSIzIi8+PHRleHQgeD0iMTU2IiB5PSI0OCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXdlaWdodD0iNzAwIiBmb250LXNpemU9IjExIiBmaWxsPSIjRDYyODM5Ij7DgCBMT1VFUjwvdGV4dD48cGF0aCBkPSJNMTU2IDU4IHYzMCIgc3Ryb2tlPSIjMEIxQjNGIiBzdHJva2Utd2lkdGg9IjMiLz48L3N2Zz4K", "lampe": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyMDAgMjAwIj48cGF0aCBkPSJNNjQgMzQgTDEzNiAzNCBMMTU2IDk2IEw0NCA5NiBaIiBmaWxsPSIjRjA4QzAwIi8+PHBhdGggZD0iTTY0IDM0IEwxMzYgMzQgTDE0MCA0NiBMNjAgNDYgWiIgZmlsbD0iI0U2NzcwMCIvPjxnIHN0cm9rZT0iI0ZGRjNCRiIgc3Ryb2tlLXdpZHRoPSIzIiBvcGFjaXR5PSIuNyI+PHBhdGggZD0iTTcwIDYwIEwxMzAgNjAiLz48cGF0aCBkPSJNNjIgNzYgTDEzOCA3NiIvPjwvZz48cmVjdCB4PSI5NiIgeT0iOTYiIHdpZHRoPSI4IiBoZWlnaHQ9IjY2IiBmaWxsPSIjNUMzQjFFIi8+PGVsbGlwc2UgY3g9IjEwMCIgY3k9IjE3MCIgcng9IjQwIiByeT0iMTAiIGZpbGw9IiM1QzNCMUUiLz48cGF0aCBkPSJNODAgOTYgUTEwMCAxMTYgMTIwIDk2IiBmaWxsPSIjRkZGM0JGIiBvcGFjaXR5PSIuOCIvPjwvc3ZnPgo=", "menuiserie": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyMDAgMjAwIj48cmVjdCB4PSIzMCIgeT0iMTE4IiB3aWR0aD0iMTUwIiBoZWlnaHQ9IjI2IiByeD0iNCIgZmlsbD0iI0M2ODY0MiIvPjxwYXRoIGQ9Ik00MCAxMjQgSDE3MCBNNDAgMTM2IEgxNzAiIHN0cm9rZT0iI0EwNTIyRCIgc3Ryb2tlLXdpZHRoPSIyIi8+PHJlY3QgeD0iNDAiIHk9IjE0NCIgd2lkdGg9IjEyIiBoZWlnaHQ9IjM2IiBmaWxsPSIjOEI1QTJCIi8+PHJlY3QgeD0iMTU4IiB5PSIxNDQiIHdpZHRoPSIxMiIgaGVpZ2h0PSIzNiIgZmlsbD0iIzhCNUEyQiIvPjxwYXRoIGQ9Ik03MCA0MCBMMTUwIDEwNCBMMTM2IDExNiBMNTYgNTIgWiIgZmlsbD0iI0FEQjVCRCIvPjxwYXRoIGQ9Ik03MCA0MCBMMTUwIDEwNCIgc3Ryb2tlPSIjNUI2MDZCIiBzdHJva2Utd2lkdGg9IjIiLz48ZyBmaWxsPSIjNUI2MDZCIj48cGF0aCBkPSJNNjAgNTYgbDQgNiIvPjxwYXRoIGQ9Ik04MCA3MiBMODQgNzYiLz48L2c+PHBhdGggZD0iTTQ0IDMwIFE0MCA1MiA1OCA1OCBMNzQgNDAgUTY2IDI2IDQ0IDMwIFoiIGZpbGw9IiNENjI4MzkiLz48L3N2Zz4K", "montre": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyMDAgMjAwIj48cmVjdCB4PSI3OCIgeT0iMTQiIHdpZHRoPSI0NCIgaGVpZ2h0PSI1MiIgcng9IjgiIGZpbGw9IiMzNDNBNDAiLz48cmVjdCB4PSI3OCIgeT0iMTM0IiB3aWR0aD0iNDQiIGhlaWdodD0iNTIiIHJ4PSI4IiBmaWxsPSIjMzQzQTQwIi8+PGNpcmNsZSBjeD0iMTAwIiBjeT0iMTAwIiByPSI0NiIgZmlsbD0iI0Q5QjQ1QSIvPjxjaXJjbGUgY3g9IjEwMCIgY3k9IjEwMCIgcj0iMzgiIGZpbGw9IiNGRkZERjUiLz48cGF0aCBkPSJNMTAwIDEwMCBMMTAwIDc0IE0xMDAgMTAwIEwxMTggMTA4IiBzdHJva2U9IiMxQjFGMkEiIHN0cm9rZS13aWR0aD0iNCIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+PGNpcmNsZSBjeD0iMTAwIiBjeT0iMTAwIiByPSI0IiBmaWxsPSIjQjg4OTJCIi8+PGcgZmlsbD0iIzFCMUYyQSI+PGNpcmNsZSBjeD0iMTAwIiBjeT0iNjgiIHI9IjIuNSIvPjxjaXJjbGUgY3g9IjEzMiIgY3k9IjEwMCIgcj0iMi41Ii8+PGNpcmNsZSBjeD0iMTAwIiBjeT0iMTMyIiByPSIyLjUiLz48Y2lyY2xlIGN4PSI2OCIgY3k9IjEwMCIgcj0iMi41Ii8+PC9nPjxyZWN0IHg9IjE0NiIgeT0iOTQiIHdpZHRoPSI4IiBoZWlnaHQ9IjEyIiByeD0iMiIgZmlsbD0iI0I4ODkyQiIvPjwvc3ZnPgo=", "ordinateur": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyMDAgMjAwIj48ZWxsaXBzZSBjeD0iMTAwIiBjeT0iMTY2IiByeD0iNzAiIHJ5PSI3IiBmaWxsPSIjRTNFOEYyIi8+PHJlY3QgeD0iMzQiIHk9IjQwIiB3aWR0aD0iMTMyIiBoZWlnaHQ9IjkyIiByeD0iMTAiIGZpbGw9IiMwQjFCM0YiLz48cmVjdCB4PSI0MiIgeT0iNDgiIHdpZHRoPSIxMTYiIGhlaWdodD0iNzQiIHJ4PSI1IiBmaWxsPSIjMUQ0RUQ4Ii8+PHJlY3QgeD0iNTIiIHk9IjYwIiB3aWR0aD0iNTAiIGhlaWdodD0iOCIgcng9IjQiIGZpbGw9IiNGRkM5M0MiLz48cmVjdCB4PSI1MiIgeT0iNzYiIHdpZHRoPSI4MCIgaGVpZ2h0PSI2IiByeD0iMyIgZmlsbD0iIzkzQzVGRCIvPjxyZWN0IHg9IjUyIiB5PSI4OCIgd2lkdGg9IjY0IiBoZWlnaHQ9IjYiIHJ4PSIzIiBmaWxsPSIjOTNDNUZEIi8+PHJlY3QgeD0iMTE4IiB5PSI5OCIgd2lkdGg9IjMwIiBoZWlnaHQ9IjE2IiByeD0iNCIgZmlsbD0iI0Q2MjgzOSIvPjxwYXRoIGQ9Ik04OCAxMzIgSDExMiBMMTE2IDE1NiBIODQgWiIgZmlsbD0iI0FEQjVCRCIvPjxyZWN0IHg9IjcwIiB5PSIxNTQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI4IiByeD0iNCIgZmlsbD0iIzBCMUIzRiIvPjwvc3ZnPgo=", "outils": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyMDAgMjAwIj48cGF0aCBkPSJNNzQgNzAgVjU2IFE3NCA0OCA4MiA0OCBIMTE4IFExMjYgNDggMTI2IDU2IFY3MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMEIxQjNGIiBzdHJva2Utd2lkdGg9IjgiLz48cmVjdCB4PSIyNCIgeT0iNzAiIHdpZHRoPSIxNTIiIGhlaWdodD0iOTQiIHJ4PSIxMiIgZmlsbD0iI0Q2MjgzOSIvPjxyZWN0IHg9IjI0IiB5PSI3MCIgd2lkdGg9IjE1MiIgaGVpZ2h0PSIyNiIgcng9IjEyIiBmaWxsPSIjQjUxRjJFIi8+PHJlY3QgeD0iODgiIHk9Ijg4IiB3aWR0aD0iMjQiIGhlaWdodD0iMTgiIHJ4PSI0IiBmaWxsPSIjRkZDOTNDIi8+PGcgdHJhbnNmb3JtPSJyb3RhdGUoLTM1IDcwIDQwKSI+PHJlY3QgeD0iNjIiIHk9IjEwIiB3aWR0aD0iMTQiIGhlaWdodD0iNjAiIHJ4PSI0IiBmaWxsPSIjOEI1QTJCIi8+PHJlY3QgeD0iNDgiIHk9IjIiIHdpZHRoPSI0MiIgaGVpZ2h0PSIxOCIgcng9IjQiIGZpbGw9IiM1QjYwNkIiLz48L2c+PGcgdHJhbnNmb3JtPSJyb3RhdGUoMzAgMTQwIDQwKSI+PHJlY3QgeD0iMTM0IiB5PSI4IiB3aWR0aD0iMTIiIGhlaWdodD0iNjIiIHJ4PSI1IiBmaWxsPSIjMUYzRkM0Ii8+PGNpcmNsZSBjeD0iMTQwIiBjeT0iOCIgcj0iMTQiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzFGM0ZDNCIgc3Ryb2tlLXdpZHRoPSI4Ii8+PC9nPjwvc3ZnPgo=", "parfum": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyMDAgMjAwIj48cmVjdCB4PSI4NCIgeT0iMjgiIHdpZHRoPSIzMiIgaGVpZ2h0PSIyNiIgcng9IjQiIGZpbGw9IiNCODg5MkIiLz48cmVjdCB4PSI5MiIgeT0iNTQiIHdpZHRoPSIxNiIgaGVpZ2h0PSIxMiIgZmlsbD0iI0Q5QjQ1QSIvPjxyZWN0IHg9IjUwIiB5PSI2NiIgd2lkdGg9IjEwMCIgaGVpZ2h0PSIxMTIiIHJ4PSIyMiIgZmlsbD0iI0YzRDlGQSIgc3Ryb2tlPSIjODYyRTlDIiBzdHJva2Utd2lkdGg9IjQiLz48cmVjdCB4PSI3MCIgeT0iMTA0IiB3aWR0aD0iNjAiIGhlaWdodD0iMzgiIHJ4PSI2IiBmaWxsPSIjZmZmIi8+PHBhdGggZD0iTTg0IDEyNCBMMTE2IDEyNCIgc3Ryb2tlPSIjODYyRTlDIiBzdHJva2Utd2lkdGg9IjQiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPjxwYXRoIGQ9Ik05MCAxMTQgTDExMCAxMTQiIHN0cm9rZT0iI0I4ODkyQiIgc3Ryb2tlLXdpZHRoPSIzIiBzdHJva2UtbGluZWNhcD0icm91bmQiLz48cGF0aCBkPSJNNjIgODQgUTYwIDEyMCA2NCAxNjAiIHN0cm9rZT0iI2ZmZiIgc3Ryb2tlLXdpZHRoPSI1IiBvcGFjaXR5PSIuNyIgZmlsbD0ibm9uZSIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+PC9zdmc+Cg==", "plomberie": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyMDAgMjAwIj48cGF0aCBkPSJNMzAgNzAgSDExMCBRMTMwIDcwIDEzMCA5MCBWMTcwIiBmaWxsPSJub25lIiBzdHJva2U9IiM1QjYwNkIiIHN0cm9rZS13aWR0aD0iMjIiLz48cmVjdCB4PSI4OCIgeT0iNTYiIHdpZHRoPSIyMCIgaGVpZ2h0PSIyOCIgcng9IjMiIGZpbGw9IiMzNDNBNDAiLz48cmVjdCB4PSIxMTYiIHk9IjExMCIgd2lkdGg9IjI4IiBoZWlnaHQ9IjIwIiByeD0iMyIgZmlsbD0iIzM0M0E0MCIvPjxwYXRoIGQ9Ik0xMzAgMTc1IHEtNiAxMCAwIDE0IHE2IC00IDAgLTE0eiIgZmlsbD0iIzM4QkRGOCIvPjxnIHRyYW5zZm9ybT0icm90YXRlKC00MCAxMjAgNjApIj48cmVjdCB4PSIxMTIiIHk9IjQwIiB3aWR0aD0iMTYiIGhlaWdodD0iOTYiIHJ4PSI2IiBmaWxsPSIjMUYzRkM0Ii8+PHBhdGggZD0iTTEwNCA0MCBhMTYgMTYgMCAxIDEgMzIgMCBsLTggMCBsMCAtMTAgbC0xNiAwIGwwIDEwIHoiIGZpbGw9IiMxRjNGQzQiLz48L2c+PC9zdmc+Cg==", "robe": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyMDAgMjAwIj48cGF0aCBkPSJNODIgMjQgTDExOCAyNCBMMTE0IDU4IFExMjggNjYgMTI2IDgyIEwxNTAgMTc2IEw1MCAxNzYgTDc0IDgyIFE3MiA2NiA4NiA1OCBaIiBmaWxsPSIjRTg1OTBDIi8+PHBhdGggZD0iTTc4IDEwMCBMMTIyIDEwMCIgc3Ryb2tlPSIjN0EyRTA1IiBzdHJva2Utd2lkdGg9IjUiLz48ZyBmaWxsPSIjRkZENDNCIj48Y2lyY2xlIGN4PSI5MCIgY3k9IjEyNSIgcj0iNiIvPjxjaXJjbGUgY3g9IjExMiIgY3k9IjE0MCIgcj0iNiIvPjxjaXJjbGUgY3g9IjgwIiBjeT0iMTU1IiByPSI2Ii8+PGNpcmNsZSBjeD0iMTI1IiBjeT0iMTY1IiByPSI2Ii8+PGNpcmNsZSBjeD0iMTAwIiBjeT0iODAiIHI9IjUiLz48L2c+PGcgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMkI4QTNFIiBzdHJva2Utd2lkdGg9IjMiPjxjaXJjbGUgY3g9IjkwIiBjeT0iMTI1IiByPSIxMCIvPjxjaXJjbGUgY3g9IjExMiIgY3k9IjE0MCIgcj0iMTAiLz48Y2lyY2xlIGN4PSI4MCIgY3k9IjE1NSIgcj0iMTAiLz48Y2lyY2xlIGN4PSIxMjUiIGN5PSIxNjUiIHI9IjEwIi8+PC9nPjxwYXRoIGQ9Ik04NiAyNCBRMTAwIDQwIDExNCAyNCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjN0EyRTA1IiBzdHJva2Utd2lkdGg9IjMiLz48L3N2Zz4K", "sac": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyMDAgMjAwIj48cGF0aCBkPSJNNzIgNzYgUTcyIDM0IDEwMCAzNCBRMTI4IDM0IDEyOCA3NiIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjNUMzQjFFIiBzdHJva2Utd2lkdGg9IjgiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPjxwYXRoIGQ9Ik00NCA3NiBMMTU2IDc2IEwxNzAgMTcwIFExNzAgMTgwIDE2MCAxODAgTDQwIDE4MCBRMzAgMTgwIDMwIDE3MCBaIiBmaWxsPSIjQTA1MjJEIi8+PHBhdGggZD0iTTQ0IDc2IEwxNTYgNzYgTDE2MCAxMDQgUTEwMCAxMjQgNDAgMTA0IFoiIGZpbGw9IiM4QjQ1MTMiLz48cmVjdCB4PSI5MCIgeT0iMTAwIiB3aWR0aD0iMjAiIGhlaWdodD0iMTYiIHJ4PSIzIiBmaWxsPSIjRDlCNDVBIi8+PHBhdGggZD0iTTUwIDE0MCBMMTUwIDE0MCIgc3Ryb2tlPSIjNUMzQjFFIiBzdHJva2Utd2lkdGg9IjIiIHN0cm9rZS1kYXNoYXJyYXk9IjQgNSIvPjwvc3ZnPgo=", "telephone": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyMDAgMjAwIj48cmVjdCB4PSI2MiIgeT0iMjIiIHdpZHRoPSI3NiIgaGVpZ2h0PSIxNTYiIHJ4PSIxNCIgZmlsbD0iIzFCMUYyQSIvPjxyZWN0IHg9IjY4IiB5PSIzMiIgd2lkdGg9IjY0IiBoZWlnaHQ9IjEzNiIgcng9IjkiIGZpbGw9IiMzQjVCREIiLz48cGF0aCBkPSJNNjggMTIwIFExMDAgOTAgMTMyIDExMCBMMTMyIDE1OSBRMTMyIDE2OCAxMjMgMTY4IEw3NyAxNjggUTY4IDE2OCA2OCAxNTkgWiIgZmlsbD0iIzdDOUJGRiIvPjxjaXJjbGUgY3g9IjEwMCIgY3k9IjcyIiByPSIxNiIgZmlsbD0iI0ZGRDE2NiIvPjxyZWN0IHg9Ijg4IiB5PSIyNiIgd2lkdGg9IjI0IiBoZWlnaHQ9IjQiIHJ4PSIyIiBmaWxsPSIjM0E0MTUyIi8+PHJlY3QgeD0iMTM4IiB5PSI1OCIgd2lkdGg9IjMiIGhlaWdodD0iMjIiIHJ4PSIxLjUiIGZpbGw9IiMzQTQxNTIiLz48L3N2Zz4K", "voiture": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyMDAgMjAwIj48ZWxsaXBzZSBjeD0iMTAwIiBjeT0iMTUwIiByeD0iODAiIHJ5PSI4IiBmaWxsPSIjRTNFOEYyIi8+PHBhdGggZD0iTTI4IDEyNiBMMzQgMTA0IFEzOCA5NCA1MCA5MiBMNzAgOTAgTDg2IDY4IFE5MCA2MiA5OCA2MiBIMTM0IFExNDIgNjIgMTQ3IDY4IEwxNjIgOTAgUTE3NiA5MiAxNzggMTA0IEwxNzggMTI2IFExNzggMTM0IDE3MCAxMzQgSDM2IFEyOCAxMzQgMjggMTI2IFoiIGZpbGw9IiNENjI4MzkiLz48cGF0aCBkPSJNOTIgNzIgSDEzMCBRMTM2IDcyIDEzOSA3NyBMMTQ4IDkwIEg4MCBaIiBmaWxsPSIjQkZEQkZFIi8+PHBhdGggZD0iTTExMiA3MiBWOTAiIHN0cm9rZT0iI0Q2MjgzOSIgc3Ryb2tlLXdpZHRoPSI0Ii8+PHJlY3QgeD0iMzAiIHk9IjEwNiIgd2lkdGg9IjE2IiBoZWlnaHQ9IjgiIHJ4PSIzIiBmaWxsPSIjRkZDOTNDIi8+PHJlY3QgeD0iMTY0IiB5PSIxMDYiIHdpZHRoPSIxMiIgaGVpZ2h0PSI4IiByeD0iMyIgZmlsbD0iI0ZGRThBMyIvPjxwYXRoIGQ9Ik02MCAxMTIgSDE1MCIgc3Ryb2tlPSIjQjUxRjJFIiBzdHJva2Utd2lkdGg9IjMiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPjxjaXJjbGUgY3g9IjY0IiBjeT0iMTM0IiByPSIxNyIgZmlsbD0iIzBCMUIzRiIvPjxjaXJjbGUgY3g9IjY0IiBjeT0iMTM0IiByPSI3IiBmaWxsPSIjQURCNUJEIi8+PGNpcmNsZSBjeD0iMTQ2IiBjeT0iMTM0IiByPSIxNyIgZmlsbD0iIzBCMUIzRiIvPjxjaXJjbGUgY3g9IjE0NiIgY3k9IjEzNCIgcj0iNyIgZmlsbD0iI0FEQjVCRCIvPjwvc3ZnPgo="};
/* ===== Socle : Preact, Supabase, cache de données, icônes, composants partagés ===== */
const { h, render } = preact;
const { useState, useEffect, useRef } = preactHooks;
const html = htm.bind(h);
const sb = supabase.createClient(window.FC_CONFIG.supabaseUrl, window.FC_CONFIG.supabaseKey, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true } });

/* Photos libres de droits (Unsplash, licence gratuite) pour les bannières et univers de Joyau */
const UNSPLASH = { attieke: "photo-1665332195309-9d75071138f0", robe: "photo-1709809081557-78f803ce93a0", sac: "photo-1605733513597-a8f8341084e6", collier: "photo-1783541507490-edb026e2a961", telephone: "photo-1511707171634-5f897ff02aa9", blender: "photo-1622818426197-d54f85b88690", parfum: "photo-1587017539504-67cfbddac569", immo: "photo-1580587771525-78b9dba3b914", hotel: "photo-1611892440504-42a792e24d32", menuiserie: "photo-1561297331-a9c00b9c2c44", outils: "photo-1581783898377-1c85bf937427", voiture: "photo-1550355291-bbee04a92027", ordinateur: "photo-1541807084-5c52b6b3adef" };
for (const k in UNSPLASH) IMG[k] = "https://images.unsplash.com/" + UNSPLASH[k] + "?w=640&q=70&auto=format&fit=crop";
const CATS = ["Tout", "Immobilier", "Services", "Gastronomie", "Mode", "Téléphones", "Bijoux & Montres", "Beauté", "Électroménager", "Maison", "Informatique", "Auto & Moto", "Bébé"];
/* Joyau : métiers des prestataires de services */
const SERVICE_CATS = ["Plomberie", "Électricité", "Menuiserie", "Maçonnerie & BTP", "Peinture & décoration", "Froid & climatisation", "Faniko & pressing", "Couture", "Coiffure & beauté", "Traiteur & événementiel", "Cours & formation", "Informatique & dépannage", "Transport & déménagement", "Nettoyage", "Autre service"];
const PROFILE_COLS = "id,nom,prenoms,profession,secteur,entreprise,photo_url,eglise,assemblee,ville,status,role";

/* Mode « Joyau seul » : ouvert par le lien /joyau (application Joyau installée à part) */
const JOYAU_MODE = window.FC_MODE === "joyau";
/* Dans l'application Joyau seule, aucune mention de Force Chrétienne */
const SUPPORT = JOYAU_MODE ? "le service client Joyau" : "Force Chrétienne";
/* Domaines : Joyau sur www.joyau-ci.com (racine), FC sur www.forcechretienne.com */
const JOYAU_HOST = /(^|\.)joyau-ci\.com$/.test(location.hostname);
const FC_HOST = /(^|\.)forcechretienne\.com$/.test(location.hostname);
const JOYAU_URL = FC_HOST || JOYAU_HOST ? "https://www.joyau-ci.com/" : location.origin + "/joyau";
const JOYAU_HOME = JOYAU_HOST ? "/" : "/joyau";
function joyauLink(q) { return JOYAU_URL + q; }
/* Liens de partage : une vraie page par annonce / boutique (aperçu WhatsApp + Google) */
function jSlug(s) { return String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60).replace(/-+$/g, ""); }
function pLink(p) { return FC_HOST || JOYAU_HOST ? "https://www.joyau-ci.com/p/" + (jSlug(p.name) ? jSlug(p.name) + "-" : "") + String(p.id).slice(0, 8) : joyauLink("?p=" + p.id); }
function sLink(s) { return FC_HOST || JOYAU_HOST ? "https://www.joyau-ci.com/s/" + (jSlug(s.name) ? jSlug(s.name) + "-" : "") + String(s.id).slice(0, 8) : joyauLink("?s=" + s.id); }
function goFC(start) { location.href = (JOYAU_HOST ? "https://www.forcechretienne.com/" : "/") + (start ? "?start=" + start : ""); }
async function shareLink(title, text, url) {
  try { if (navigator.share) { await navigator.share({ title, text, url }); return; } } catch (e) { if (e && e.name === "AbortError") return; }
  try { await navigator.clipboard.writeText(url); toast("Lien copié : collez-le dans WhatsApp ou vos réseaux."); }
  catch (e) { openSheet("copy", { url }); }
}

/* État global de l'interface */
const S = { session: null, me: null, booted: false, guest: false, recovery: false };
const UI = { tab: "home", stack: [], sheet: null, toast: "", toastT: 0, start: "" };
let REV = 0;
let rerender = () => {};
function refresh() { REV++; rerender(); }
function go(tab) { UI.tab = tab; UI.stack = []; UI.sheet = null; armBack(); rerender(); try { window.scrollTo(0, 0); } catch (e) {} }
function push(type, data) { UI.stack.push(Object.assign({ type }, data || {})); UI.sheet = null; armBack(); rerender(); }
function back() { UI.stack.pop(); rerender(); }
function openSheet(type, data) { UI.sheet = Object.assign({ type }, data || {}); armBack(); rerender(); }
function closeSheet() { UI.sheet = null; rerender(); }
function toast(msg) { UI.toast = msg; clearTimeout(UI.toastT); UI.toastT = setTimeout(() => { UI.toast = ""; rerender(); }, 3000); rerender(); }
function isMember() { return !!(S.me && S.me.status === "active" && S.me.account_type !== "seller"); }
function isSeller() { return !!(S.me && S.me.account_type === "seller"); }
function canSell() { return !!(S.me && (S.me.status === "active" || S.me.status === "pending")); }
/* Un vendeur Joyau demande à rejoindre le réseau Force Chrétienne */
function startUpgrade() { if (JOYAU_MODE) { goFC("upgrade"); return; } S.guest = false; UI.sheet = null; UI.stack = []; UI.start = "upgrade"; rerender(); }
/* Ordinateur : écran de 1024 px et plus (téléphones et tablettes gardent la version mobile) */
const DESK_MQ = window.matchMedia ? window.matchMedia("(min-width: 1024px)") : null;
function isDesk() { return !!(DESK_MQ && DESK_MQ.matches); }
function isAdmin() { return !!(S.me && S.me.role === "admin"); }
function uid() { return S.session ? S.session.user.id : null; }

/* Messages d'erreur compréhensibles */
function errText(e) {
  const m = (e && (e.message || e.error_description || String(e))) || "";
  if (/^FC: /.test(m)) return m.slice(4);
  if (/Invalid login credentials/i.test(m)) return "E-mail ou mot de passe incorrect.";
  if (/Email not confirmed/i.test(m)) return "Confirmez d'abord votre adresse e-mail grâce au lien reçu, puis reconnectez-vous.";
  if (/User already registered|already been registered/i.test(m)) return "Un compte existe déjà avec cet e-mail. Connectez-vous.";
  if (/Password should be at least|weak/i.test(m)) return "Mot de passe trop faible : 8 caractères minimum, avec des lettres et des chiffres.";
  if (/rate limit|too many/i.test(m)) return "Trop de tentatives. Patientez quelques minutes puis réessayez.";
  if (/Failed to fetch|NetworkError|network/i.test(m)) return "Connexion internet indisponible. Vérifiez votre réseau et réessayez.";
  if (/row-level security|permission denied/i.test(m)) return "Action non autorisée pour votre compte.";
  if (/duplicate key/i.test(m)) return "C'est déjà fait.";
  if (/payload too large|exceeded the maximum/i.test(m)) return "Fichier trop lourd. Choisissez une image plus légère.";
  return "Une erreur est survenue. Réessayez dans un instant.";
}
function fail(e) { console.error(e); toast(errText(e)); }
async function q(promise) { const r = await promise; if (r.error) throw r.error; return r.data; }

/* Lecture de données avec cache : relue automatiquement après chaque modification (refresh) */
const CACHE = {};
function useData(key, fetcher, deps) {
  const [st, setSt] = useState(() => (key in CACHE ? { data: CACHE[key], loading: false } : { data: null, loading: true }));
  useEffect(() => {
    let on = true;
    if (!(key in CACHE)) setSt({ data: null, loading: true });
    fetcher().then(d => { CACHE[key] = d; if (on) setSt({ data: d, loading: false }); })
      .catch(e => { console.error(key, e); if (on) setSt(s => ({ data: s.data, loading: false, error: e })); });
    return () => { on = false; };
  }, [key, REV].concat(deps || []));
  return st;
}

/* Fichiers : compression puis envoi dans Supabase Storage */
function compress(file, max) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const s = Math.min(1, max / Math.max(img.width, img.height));
      const c = document.createElement("canvas");
      c.width = Math.round(img.width * s); c.height = Math.round(img.height * s);
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url);
      c.toBlob(b => b ? resolve(b) : reject(new Error("Image illisible")), "image/jpeg", 0.82);
    };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error("Image illisible")); };
    img.src = url;
  });
}
async function uploadFile(bucket, blob, name) {
  const path = uid() + "/" + name + "-" + Date.now() + ".jpg";
  await q(sb.storage.from(bucket).upload(path, blob, { contentType: "image/jpeg", upsert: true }));
  return path;
}
async function uploadRaw(bucket, file, name, ext, type) {
  const path = uid() + "/" + name + "-" + Date.now() + "." + ext;
  await q(sb.storage.from(bucket).upload(path, file, { contentType: type, upsert: true }));
  return path;
}
function publicUrl(bucket, path) { return sb.storage.from(bucket).getPublicUrl(path).data.publicUrl; }
/* Documents (CV, lettre) : Word, PDF ou image */
const DOC_ACCEPT = ".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document,image/*";
function docKind(f) { const n = (f && f.name || "").toLowerCase(), t = (f && f.type) || ""; if (/pdf$/.test(t) || n.endsWith(".pdf")) return "pdf"; if (n.endsWith(".docx") || /wordprocessingml/.test(t)) return "docx"; if (n.endsWith(".doc") || /msword/.test(t)) return "doc"; if (/^image\//.test(t) || /\.(jpe?g|png|webp|heic|heif)$/.test(n)) return "img"; return ""; }
async function uploadDoc(bucket, f, name) {
  const k = docKind(f);
  if (k === "img") return uploadFile(bucket, await compress(f, 1800), name);
  return uploadRaw(bucket, f, name, k, k === "pdf" ? "application/pdf" : k === "docx" ? "application/vnd.openxmlformats-officedocument.wordprocessingml.document" : "application/msword");
}
function DocUpload({ id, label, sub, file, onFile }) {
  const k = file ? docKind(file) : "";
  return html`<label class="upload" for=${id}>
    <span class="thumb">${file ? html`<span style=${"font:800 12px var(--f-head);color:" + (k === "pdf" ? "#B91C1C" : k === "img" ? "#15803D" : "#1D4ED8")}>${k === "pdf" ? "PDF" : k === "img" ? "IMAGE" : "WORD"}</span>` : html`<${Icon} n="file" s=${26} c="#8E6A1C" />`}</span>
    <span class="grow col" style="gap:3px;min-width:0"><b style="font-size:14.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${file ? file.name : label}</b><span class="small muted">${file ? "Fichier ajouté · changer" : sub || "Word, PDF ou photo · 6 Mo maximum"}</span></span>
    <input id=${id} type="file" accept=${DOC_ACCEPT} onChange=${e => { const f = e.target.files[0]; if (!f) return; if (!docKind(f)) { toast("Choisissez un fichier Word, PDF ou une image."); return; } if (f.size > 6 * 1024 * 1024) { toast("Fichier trop lourd : 6 Mo maximum."); return; } onFile(f); }} />
  </label>`;
}
/* Photo de couverture du profil : cadrage réglable (position + zoom, enregistrés dans cover_pos « x y zoom ») */
function coverPos(p) { const v = String((p && p.cover_pos) || "").split(" ").map(Number); return { x: isFinite(v[0]) && v.length > 1 ? v[0] : 50, y: isFinite(v[1]) ? v[1] : 50, z: v[2] >= 1 ? v[2] : 1 }; }
function coverImgStyle(c) { return "object-position:" + c.x + "% " + c.y + "%;transform:scale(" + c.z + ");transform-origin:" + c.x + "% " + c.y + "%"; }
function Cover({ p, edit, h }) {
  const [busy, setBusy] = useState(false);
  const [adj, setAdj] = useState(null); const [saving, setSaving] = useState(false);
  const box = useRef(null), drag = useRef(null), img = useRef(null);
  const url = p && p.cover_url;
  const c = adj || coverPos(p);
  const change = async e => {
    const f = e.target.files[0]; if (!f) return; setBusy(true);
    try { const b = await compress(f, 1800); const u = publicUrl("avatars", await uploadFile("avatars", b, "couverture")); await q(sb.from("profiles").update({ cover_url: u, cover_pos: "" }).eq("id", uid())); await loadMe(); refresh(); setAdj({ x: 50, y: 50, z: 1 }); toast("Photo ajoutée : faites-la glisser pour choisir la partie visible."); }
    catch (x) { fail(x); }
    setBusy(false); e.target.value = "";
  };
  const remove = () => openSheet("confirm", { title: "Retirer la photo de couverture ?", text: "Le fond doré par défaut sera remis.", ok: "Retirer", fn: async () => { await q(sb.from("profiles").update({ cover_url: "", cover_pos: "" }).eq("id", uid())); await loadMe(); toast("Photo de couverture retirée."); } });
  const save = async () => { setSaving(true); try { await q(sb.from("profiles").update({ cover_pos: [c.x, c.y, c.z].map(n => Math.round(n * 100) / 100).join(" ") }).eq("id", uid())); await loadMe(); setAdj(null); refresh(); toast("Cadrage enregistré."); } catch (x) { fail(x); } setSaving(false); };
  const down = e => { if (!adj) return; e.preventDefault(); drag.current = { px: e.clientX, py: e.clientY, x: c.x, y: c.y }; try { e.currentTarget.setPointerCapture(e.pointerId); } catch (x) {} };
  const move = e => {
    const d = drag.current; if (!adj || !d || !box.current) return;
    const cw = box.current.clientWidth, ch = box.current.clientHeight, im = img.current;
    const ar = im && im.naturalWidth ? im.naturalWidth / im.naturalHeight : 16 / 9;
    const rw = Math.max(cw, ch * ar) * c.z, rh = Math.max(ch, cw / ar) * c.z;
    const ox = rw - cw, oy = rh - ch, cl = v => Math.max(0, Math.min(100, v));
    setAdj({ x: ox > 1 ? cl(d.x - (e.clientX - d.px) / ox * 100) : 50, y: oy > 1 ? cl(d.y - (e.clientY - d.py) / oy * 100) : 50, z: c.z });
  };
  const up = () => { drag.current = null; };
  return html`<div ref=${box} class=${"cover" + (url ? " has-img" : "") + (adj ? " adjusting" : "")} style=${h ? "height:" + h + "px" : ""}
      onPointerDown=${down} onPointerMove=${move} onPointerUp=${up} onPointerCancel=${up}>
    ${url && html`<img ref=${img} class="cover-img" src=${url} alt="" draggable="false" style=${coverImgStyle(c)} />`}
    ${adj && html`<span class="cover-hint"><${Icon} n="arrow" s=${14} c="#fff" />Faites glisser la photo</span>`}
    ${edit && !adj && html`<span class="cover-acts">
      ${url && !busy && html`<button class="cover-btn" aria-label="Retirer la photo de couverture" onClick=${remove}><${Icon} n="trash" s=${15} c="#fff" /></button>`}
      ${url && !busy && html`<button class="cover-btn" onClick=${() => setAdj(coverPos(p))}><${Icon} n="edit" s=${15} c="#fff" /><span>Ajuster</span></button>`}
      <label class="cover-btn" for="me-cover" aria-label="Changer la photo de couverture">${busy ? html`<span class="spin sm" style="border-color:#fff;border-top-color:transparent"></span>` : html`<${Icon} n="camera" s=${16} c="#fff" />`}<span>${url ? "Changer" : "Ajouter une couverture"}</span></label>
      <input id="me-cover" type="file" accept="image/*" class="sr" onChange=${change} />
    </span>`}
    ${adj && html`<div class="cover-bar" onPointerDown=${e => e.stopPropagation()}>
      <label class="cover-zoom"><${Icon} n="search" s=${15} c="#fff" /><input type="range" min="1" max="3" step="0.05" value=${c.z} aria-label="Zoom" onInput=${e => setAdj({ x: c.x, y: c.y, z: +e.target.value })} /></label>
      <button class="cover-btn" onClick=${() => setAdj(null)}>Annuler</button>
      <button class="cover-btn cover-ok" disabled=${saving} onClick=${save}>${saving ? "…" : "Enregistrer"}</button>
    </div>`}
  </div>`;
}
/* CV du profil : visible par tous les membres validés */
async function openCvFile(path) { try { window.open(await signedUrl("cvs", path), "_blank", "noopener"); } catch (e) { fail(e); } }
function CvButton({ p, cls }) { return p && p.cv_path ? html`<button class=${cls || "btn btn-line btn-sm grow"} onClick=${() => openCvFile(p.cv_path)}><${Icon} n="file" s=${17} />Voir le CV</button>` : null; }
function CvBox() {
  const me = S.me || {};
  const [busy, setBusy] = useState(false);
  const save = async file => {
    setBusy(true);
    try { const path = await uploadDoc("cvs", file, "cv-profil"); await q(sb.from("profiles").update({ cv_path: path, cv_at: new Date().toISOString() }).eq("id", uid())); await loadMe(); refresh(); toast("CV enregistré sur votre profil."); }
    catch (e) { fail(e); }
    setBusy(false);
  };
  const remove = () => openSheet("confirm", { title: "Retirer votre CV ?", text: "Il ne sera plus visible sur votre profil. Les candidatures déjà envoyées gardent leur CV.", ok: "Retirer", fn: async () => { await q(sb.from("profiles").update({ cv_path: "", cv_at: null }).eq("id", uid())); await loadMe(); toast("CV retiré du profil."); } });
  return html`<div class="card col" style="gap:10px">
    <b>Mon CV</b>
    <span class="small muted" style="margin-top:-6px;line-height:1.45">Visible par tous les membres de Force Chrétienne, et joint automatiquement quand vous postulez à une offre.</span>
    ${me.cv_path && html`<div class="row" style="gap:10px"><span class="logo-sq" style="background:var(--gold-soft);color:#8E6A1C;width:42px;height:42px"><${Icon} n="file" s=${20} c="#8E6A1C" /></span><span class="grow small"><b>CV en ligne</b><br /><span class="muted">${me.cv_at ? "Mis à jour le " + new Date(me.cv_at).toLocaleDateString("fr-FR") : ""}</span></span><button class="link" style="font-size:13px" onClick=${() => openCvFile(me.cv_path)}>Voir</button><button class="link" style="font-size:13px;color:#B91C1C" onClick=${remove}>Retirer</button></div>`}
    ${busy ? html`<div class="row small muted" style="gap:8px"><span class="spin sm"></span>Envoi du CV…</div>`
      : html`<${DocUpload} id="ep-cv" label=${me.cv_path ? "Remplacer mon CV" : "Ajouter mon CV"} sub="Word, PDF ou photo · 6 Mo maximum" onFile=${save} />`}
  </div>`;
}
async function signedUrl(bucket, path) { const d = await q(sb.storage.from(bucket).createSignedUrl(path, 600)); return d.signedUrl; }

/* Formats */
function fmt(n) { return String(Math.round(n || 0)).replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " FCFA"; }
/* Prix d'une annonce Joyau : prix fixe, « à partir de » ou « sur devis » (services) */
function priceLabel(p) { return p && p.kind === "service" ? (p.price_mode === "devis" ? "Sur devis" : p.price_mode === "des" ? "À partir de " + fmt(p.price) : fmt(p.price)) : ((typeof immoPrice === "function" && p && immoPrice(p)) || fmt(p && p.price) + (p && p.specs && p.specs.transaction === "Location" ? " / mois" : "")); }
function ago(d) {
  const s = (Date.now() - new Date(d).getTime()) / 1000;
  if (s < 60) return "à l'instant";
  if (s < 3600) return "il y a " + Math.floor(s / 60) + " min";
  if (s < 86400) return "il y a " + Math.floor(s / 3600) + " h";
  if (s < 172800) return "hier";
  if (s < 604800) return "il y a " + Math.floor(s / 86400) + " j";
  return new Date(d).toLocaleDateString("fr-FR", { day: "numeric", month: "short" });
}
function hhmm(d) { const x = new Date(d); return String(x.getHours()).padStart(2, "0") + ":" + String(x.getMinutes()).padStart(2, "0"); }
function fullName(p) { return p ? (p.prenoms + " " + p.nom) : "Membre"; }
function jobLine(p) { return p ? ((p.profession || "") + (p.secteur ? " (" + p.secteur + ")" : "") + (p.entreprise ? " · " + p.entreprise : "")) : ""; }
/* Domaines d'activité proposés (saisie libre possible) */
const SECTEURS = ["Agriculture & Agroalimentaire", "Banque & Finance", "Assurance", "BTP & Immobilier", "Commerce & Distribution", "Communication & Marketing", "Comptabilité & Audit", "Droit & Justice", "Éducation & Formation", "Énergie & Mines", "Hôtellerie & Restauration", "Industrie", "Informatique & Télécoms", "Mode & Beauté", "ONG & Humanitaire", "Santé & Pharmacie", "Services publics & Administration", "Transport & Logistique", "Artisanat", "Ministère & Église"];
function SecteurInput({ id, value, onInput, err }) { return html`<span><input id=${id} class=${"input" + (err ? " err" : "")} list=${id + "-l"} value=${value} onInput=${onInput} placeholder="Ex. Agroalimentaire, BTP, Santé…" /><datalist id=${id + "-l"}>${SECTEURS.map(x => html`<option key=${x} value=${x} />`)}</datalist></span>`; }
/* Bouton « retour » du téléphone : ferme ce qui est ouvert, puis revient à l'accueil ; il ne quitte jamais l'application.
   On garde quelques pages « tampon » dans l'historique, rechargées à chaque toucher (les navigateurs ignorent celles ajoutées sans geste de l'utilisateur). */
let BACK_GUARDS = 0;
function armBack() { try { while (BACK_GUARDS < 3) { history.pushState({ fcBack: 1 }, ""); BACK_GUARDS++; } } catch (e) {} }
function onHardBack() {
  BACK_GUARDS = Math.max(0, BACK_GUARDS - 1);
  if (UI.sheet) { UI.sheet = null; rerender(); }
  else if (UI.stack.length) { UI.stack.pop(); rerender(); }
  else if ((JOYAU_MODE || UI.tab === "joyau") && ((UI.jcat && UI.jcat !== "Tout") || UI.jq)) { UI.jcat = "Tout"; UI.jq = ""; UI.jf = {}; rerender(); }
  else if (!JOYAU_MODE && UI.tab !== "home" && typeof isMember === "function" && isMember()) { UI.tab = "home"; rerender(); try { window.scrollTo(0, 0); } catch (e) {} }
  armBack();
}
try { addEventListener("popstate", onHardBack); addEventListener("pointerdown", armBack, true); addEventListener("keydown", armBack, true); armBack(); } catch (e) {}
function initials(name) { return String(name || "?").replace(/[^A-Za-zÀ-ÿ' -]/g, "").split(/[\s-]+/).filter(w => w.length > 1).slice(0, 2).map(w => w[0].toUpperCase()).join("") || "?"; }
const AV_COLORS = [["#F3E7C6", "#5B4612"], ["#23262D", "#F6DC8A"], ["#E9E9EE", "#23262D"], ["#DCD3BD", "#3A3220"], ["#3A3D45", "#FFFFFF"], ["#F7EED6", "#8E6A1C"]];
function avColor(id) { let n = 0; for (const c of String(id)) n += c.charCodeAt(0); return AV_COLORS[n % AV_COLORS.length]; }
function waNumber(p) { const d = String(p || "").replace(/\D/g, ""); if (!d) return ""; if (d.length === 10) return "225" + d; return d; }

/* ===== Notifications sur le téléphone (Web Push) ===== */
const PUSH_URL = window.FC_CONFIG.supabaseUrl + "/functions/v1/push";
function isIOS() { return /iPhone|iPad|iPod/.test(navigator.userAgent); }
function isStandalone() { try { return matchMedia("(display-mode: standalone)").matches || navigator.standalone === true; } catch (e) { return false; } }
function pushSupported() { return "serviceWorker" in navigator && "PushManager" in window && "Notification" in window; }
function b64ToU8(s) { const p = s.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((s.length + 3) % 4); const b = atob(p); const u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u; }
async function pushState() {
  if (!pushSupported()) return isIOS() && !isStandalone() ? "ios-install" : "unsupported";
  if (Notification.permission === "denied") return "denied";
  try { const reg = await navigator.serviceWorker.getRegistration(); const s = reg && await reg.pushManager.getSubscription(); return s && Notification.permission === "granted" ? "on" : "off"; } catch (e) { return "off"; }
}
async function enablePush() {
  const st = await pushState();
  if (st === "ios-install") throw new Error("IOS_INSTALL");
  if (st === "unsupported") throw new Error("UNSUPPORTED");
  const perm = await Notification.requestPermission();
  if (perm !== "granted") throw new Error("DENIED");
  if (!navigator.serviceWorker.controller) { try { await navigator.serviceWorker.register("/sw.js"); } catch (e) {} }
  const reg = await navigator.serviceWorker.ready;
  const r = await fetch(PUSH_URL, { method: "POST", headers: { "Content-Type": "application/json", apikey: window.FC_CONFIG.supabaseKey }, body: JSON.stringify({ action: "key" }) });
  const { publicKey } = await r.json();
  let sub = await reg.pushManager.getSubscription();
  if (!sub) sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64ToU8(publicKey) });
  const j = sub.toJSON();
  await q(sb.rpc("save_push_subscription", { p_endpoint: j.endpoint, p_p256dh: j.keys.p256dh, p_auth: j.keys.auth }));
}
async function disablePush() {
  const reg = await navigator.serviceWorker.getRegistration(); const s = reg && await reg.pushManager.getSubscription();
  if (s) { try { await sb.from("push_subscriptions").delete().eq("endpoint", s.endpoint); } catch (e) {} await s.unsubscribe(); }
}
function pushError(e) {
  const m = e && e.message;
  if (m === "IOS_INSTALL") return "Sur iPhone, ajoutez d'abord l'application à l'écran d'accueil (Partager → Sur l'écran d'accueil), puis activez les notifications depuis l'icône.";
  if (m === "DENIED") return "Les notifications sont bloquées. Autorisez-les dans les réglages du navigateur pour ce site, puis réessayez.";
  if (m === "UNSUPPORTED") return "Ce navigateur ne gère pas les notifications. Utilisez Chrome sur Android, ou l'application installée sur iPhone.";
  return errText(e);
}
/* Carte « Activer les notifications » (inscription, accueil, profil) */
function PushCard({ title, text, compact, onDone }) {
  const [st, setSt] = useState("…");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  useEffect(() => { pushState().then(setSt); }, []);
  const on = async () => { setBusy(true); setMsg(""); try { await enablePush(); setSt("on"); toast("Notifications activées sur ce téléphone."); onDone && onDone(); } catch (e) { setMsg(pushError(e)); pushState().then(setSt); } setBusy(false); };
  if (st === "…" || (compact && st === "unsupported")) return null;
  if (st === "on") return compact ? null : html`<div class="feature" style="background:var(--ok-soft)"><span class="ic"><${Icon} n="bell" c="#15803D" /></span><span><b style="color:#15803D">Notifications activées</b><br /><span class="small muted">Vous serez prévenu sur ce téléphone, même application fermée.</span></span></div>`;
  return html`<div class="card col" style="gap:10px;border-color:var(--gold-line);background:#FFFCF4">
    <span class="row" style="align-items:flex-start"><span class="icon-btn" style="background:var(--gold-soft);flex:none"><${Icon} n="bell" s=${21} c="#8E6A1C" /></span><span class="grow"><b>${title || "Activez les notifications"}</b><br /><span class="small muted" style="line-height:1.45">${text || "Messages, invitations, candidatures, validation de votre adhésion : soyez prévenu sur ce téléphone, même application fermée."}</span></span></span>
    ${st === "ios-install" ? html`<span class="small" style="line-height:1.5;color:#5B4612">Sur iPhone : touchez <b>Partager</b> puis <b>Sur l'écran d'accueil</b>, ouvrez l'application depuis son icône, puis revenez ici.</span>`
      : st === "denied" ? html`<span class="small" style="line-height:1.5;color:var(--danger)">Les notifications sont bloquées pour ce site. Autorisez-les dans les réglages du navigateur (icône à gauche de l'adresse → Notifications → Autoriser).</span>`
      : st === "unsupported" ? html`<span class="small muted">Ce navigateur ne gère pas les notifications.</span>`
      : html`<${Busy} on=${busy} cls="btn btn-gold btn-block" onClick=${on}><${Icon} n="bell" s=${18} />Activer les notifications<//>`}
    ${msg && html`<span class="small" style="color:var(--danger);line-height:1.45">${msg}</span>`}
  </div>`;
}

/* Favoris Joyau : gardés sur l'appareil */
function getFavs() { try { return JSON.parse(localStorage.getItem("fc-favs") || "[]"); } catch (e) { return []; } }
function toggleFav(id) { const f = getFavs(); const i = f.indexOf(id); if (i >= 0) f.splice(i, 1); else { f.push(id); toast("Ajouté à vos favoris."); } try { localStorage.setItem("fc-favs", JSON.stringify(f)); } catch (e) {} rerender(); }

/* ===== Icônes ===== */
const ICONS = {
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
  home: '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-5h4v5"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7"/><path d="M18 14a6 6 0 0 1 3.5 6"/>',
  chat: '<path d="M4 5h16v11H9l-5 4z"/>',
  brief: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5h6v2"/><path d="M3 13h18"/>',
  bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 21h4"/>',
  back: '<path d="M15 5l-7 7 7 7"/>', close: '<path d="M6 6l12 12M18 6L6 18"/>', flag: '<path d="M5 21V4"/><path d="M5 4h12l-2.5 4L17 12H5"/>', plus: '<path d="M12 5v14M5 12h14"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',
  heart: '<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/>',
  like: '<path d="M7 11v9H4v-9z"/><path d="M7 11l4-7a2 2 0 0 1 3 2l-1 5h6a2 2 0 0 1 2 2.3l-1.2 5A2 2 0 0 1 17.8 20H7"/>',
  comment: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12h5"/>',
  share: '<path d="M4 12v7h16v-7"/><path d="M12 3v12"/><path d="M7 8l5-5 5 5"/>',
  send: '<path d="M4 12l16-8-6 16-2-7z"/>',
  photo: '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="11" r="2"/><path d="M21 17l-5-5-8 7"/>',
  camera: '<path d="M4 7h3l2-3h6l2 3h3v12H4z"/><circle cx="12" cy="13" r="3.5"/>',
  check: '<path d="M5 12l5 5 9-10"/>',
  pin: '<path d="M12 21s-7-6.5-7-12a7 7 0 0 1 14 0c0 5.5-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/>',
  church: '<path d="M12 2v6M9 5h6"/><path d="M5 22V12l7-4 7 4v10"/><path d="M10 22v-5h4v5"/>',
  card: '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="11" r="2"/><path d="M6 16a3 3 0 0 1 6 0M14 10h4M14 13h3"/>',
  edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13 7l4 4"/>',
  trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
  logout: '<path d="M10 4H5v16h5"/><path d="M14 8l4 4-4 4M18 12H9"/>',
  shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
  phone: '<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M11 18h2"/>',
  download: '<path d="M12 4v11M7 10l5 5 5-5"/><path d="M4 19h16"/>',
  store: '<path d="M4 9l1.5-5h13L20 9"/><path d="M4 9h16v2a3 3 0 0 1-5 2 3 3 0 0 1-6 0 3 3 0 0 1-5-2z"/><path d="M5 13v7h14v-7"/>',
  wa: '<path d="M3 21l1.65-4.5A9 9 0 1 1 8 20.3L3 21z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 .8a4 4 0 0 1-1.8-1.8l.8-1-1-2z"/>',
  tool: '<path d="M14.5 6.5a4 4 0 0 0 5 5L12 19a2.1 2.1 0 0 1-3-3z"/><path d="M14.5 6.5L17 4l3 3-2.5 2.5"/>',
  wrench: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
  building: '<path d="M4 21V5l8-3v19"/><path d="M12 9h8v12"/><path d="M7 8h2M7 12h2M7 16h2M15 13h2M15 17h2"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.5 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
  refresh: '<path d="M20 12a8 8 0 1 1-2.3-5.6"/><path d="M20 4v5h-5"/>',
  file: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/>',
  eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'
};
function Icon({ n, s = 22, c = "currentColor", w = 2, fill = "none" }) {
  return html`<svg width=${s} height=${s} viewBox="0 0 24 24" fill=${fill} stroke=${c} stroke-width=${w} stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" dangerouslySetInnerHTML=${{ __html: ICONS[n] || "" }}></svg>`;
}

/* ===== Logos ===== */
function Shield({ s = 38 }) {
  return html`<svg width=${s} height=${s} viewBox="0 0 100 100" aria-hidden="true" style="flex:none"><path d="M50 6 L86 18 V46 C86 70 70 86 50 94 C30 86 14 70 14 46 V18 Z" fill="url(#fcGold)"></path><path d="M50 13 L79 23 V46 C79 66 66 79 50 86 C34 79 21 66 21 46 V23 Z" fill="none" stroke="#FFFFFF" stroke-width="2" opacity="0.85"></path><rect x="45" y="26" width="10" height="48" rx="2" fill="#23262D"></rect><rect x="32" y="39" width="36" height="10" rx="2" fill="#23262D"></rect></svg>`;
}
function Bag({ s = 30, handle = "#1F3FC4" }) {
  return html`<svg width=${s} height=${s} viewBox="0 0 100 100" aria-hidden="true" style="flex:none"><path d="M34 34 C34 13 46 13 46 34 M54 34 C54 13 66 13 66 34" fill="none" stroke=${handle} stroke-width="6" stroke-linecap="round"></path><path d="M22 33 H78 L83 82 Q83.6 88 77.5 88 H22.5 Q16.4 88 17 82 Z" fill="#D62839"></path><path d="M22 33 H78 L78.9 41 H21.1 Z" fill="#B51F2E"></path><polygon points="37,57 43.5,49 56.5,49 63,57 50,74" fill="#1F3FC4" stroke="#FFFFFF" stroke-width="2" stroke-linejoin="round"></polygon><polygon points="43.5,49 50,57 56.5,49" fill="#5B7BFF"></polygon></svg>`;
}
function JoyauLogo({ slogan = true }) {
  return html`<span class="j-logo"><span class="sq"><${Bag} s=${28} /></span><span><b>joyau</b>${slogan && html`<small>ICI, ON VEND TOUT</small>`}</span></span>`;
}
function Wordmark() {
  const ch = "CHRÉTIENNE".split(""), sl = "RAYONNER ENSEMBLE".split("");
  return html`<span class="wordmark"><span class="force">FORCE</span><span class="bar"></span>
    <span class="just ch">${ch.map((c, i) => html`<span key=${i}>${c}</span>`)}</span>
    <span class="just sl">${sl.map((c, i) => html`<span key=${i}>${c === " " ? " " : c}</span>`)}</span></span>`;
}

/* ===== Composants partagés ===== */
function Avatar({ p, size = 44 }) {
  const id = p ? p.id : "x";
  const [bg, fg] = avColor(id);
  return html`<span class="av" style=${`width:${size}px;height:${size}px;background:${bg};color:${fg};font-size:${Math.round(size / 2.7)}px`}>${p && p.photo_url ? html`<img src=${p.photo_url} alt="" loading="lazy" />` : initials(fullName(p))}</span>`;
}
function Verified({ s = 15 }) {
  return html`<span class="verified" title=${JOYAU_MODE ? "Vendeur vérifié" : "Membre vérifié"}><svg width=${s} height=${s} viewBox="0 0 24 24" aria-label=${JOYAU_MODE ? "Vendeur vérifié" : "Membre vérifié"} role="img"><path d="M12 2l2.4 1.8 3-.2.9 2.9 2.5 1.7-1 2.8 1 2.8-2.5 1.7-.9 2.9-3-.2L12 22l-2.4-1.8-3 .2-.9-2.9L3.2 15.8l1-2.8-1-2.8 2.5-1.7.9-2.9 3 .2z" fill="url(#fcGold)"></path><path d="M8.5 12l2.5 2.5 4.5-5" fill="none" stroke="#23262D" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></svg></span>`;
}
function OvHead({ title, right, onBack }) {
  return html`<div class="ov-head"><button class="icon-btn" onClick=${onBack || back} aria-label="Retour"><${Icon} n="back" /></button><h1>${title}</h1>${right || ""}</div>`;
}
function Field({ label, req, hint, err, children }) {
  return html`<div class="field"><label>${label}${req && html` <span class="req">*</span>`}</label>${children}${hint && html`<span class="hint">${hint}</span>`}${err && html`<span class="err-msg">${err}</span>`}</div>`;
}
/* Sélection d'image : garde le fichier compressé (Blob) et un aperçu local */
function Upload({ id, label, sub, preview, onFile, max = 1200, icon = "camera", done }) {
  const [busy, setBusy] = useState(false);
  return html`<label class="upload" for=${id}>
    <span class="thumb">${preview ? html`<img src=${preview} alt="" />` : html`<${Icon} n=${icon} s=${26} c="#8E6A1C" />`}</span>
    <span class="grow col" style="gap:3px"><b style="font-size:14.5px">${busy ? "Préparation…" : preview ? (done || "Image ajoutée · changer") : label}</b><span class="small muted">${sub}</span></span>
    <input id=${id} type="file" accept="image/*" onChange=${async e => { const f = e.target.files[0]; if (!f) return; setBusy(true); try { const b = await compress(f, max); onFile(b, URL.createObjectURL(b)); } catch (x) { toast("Impossible de lire cette image. Essayez une photo JPG ou PNG."); } setBusy(false); }} />
  </label>`;
}
/* Sélection d'un fichier PDF (6 Mo maximum) */
function PdfUpload({ id, label, sub, file, onFile }) {
  return html`<label class="upload" for=${id}>
    <span class="thumb">${file ? html`<span style="font:800 13px var(--f-head);color:#B91C1C">PDF</span>` : html`<${Icon} n="file" s=${26} c="#8E6A1C" />`}</span>
    <span class="grow col" style="gap:3px;min-width:0"><b style="font-size:14.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${file ? file.name : label}</b><span class="small muted">${file ? "Fichier ajouté · changer" : sub}</span></span>
    <input id=${id} type="file" accept="application/pdf,.pdf" onChange=${e => { const f = e.target.files[0]; if (!f) return; if (!/pdf$/i.test(f.type) && !/\.pdf$/i.test(f.name)) { toast("Choisissez un fichier PDF."); return; } if (f.size > 6 * 1024 * 1024) { toast("Fichier trop lourd : 6 Mo maximum."); return; } onFile(f); }} />
  </label>`;
}
function Empty({ icon = "info", title, text, children }) {
  return html`<div class="empty"><span class="icon-btn" style="width:56px;height:56px;border-radius:18px"><${Icon} n=${icon} s=${26} /></span><b style="color:var(--ink);font-size:16px">${title}</b>${text && html`<span class="small" style="max-width:320px;line-height:1.5">${text}</span>`}${children}</div>`;
}
function Loading({ label }) { return html`<div class="empty"><span class="spin"></span><span class="small">${label || "Chargement…"}</span></div>`; }
function Sheet({ children, onClose }) {
  return html`<div class="sheet-bg" onClick=${e => { if (e.target === e.currentTarget) (onClose || closeSheet)(); }}><div class="sheet" role="dialog" aria-modal="true"><div class="grab"></div>${children}</div></div>`;
}
function Busy({ on, children, cls = "btn btn-gold btn-block", onClick, type, style, disabled }) {
  return html`<button class=${cls} type=${type || "button"} style=${style || ""} disabled=${on || disabled} onClick=${onClick}>${on ? html`<span class="spin sm"></span>Patientez…` : children}</button>`;
}
function JoinPrompt({ what }) {
  return html`<${Sheet}>
    <div class="col center" style="align-items:center;gap:12px;padding:6px 4px 4px">
      <${Shield} s=${58} />
      <h2 style="font-size:21px">Réservé aux membres</h2>
      <p class="muted" style="line-height:1.55"><b style="color:var(--ink)">${what || "Cette fonctionnalité"}</b> : accès réservé aux membres validés de Force Chrétienne. Vous pouvez continuer à acheter sur Joyau sans compte.</p>
      <button class="btn btn-gold btn-block" onClick=${() => { if (isSeller()) { startUpgrade(); return; } if (JOYAU_MODE) { goFC(S.session ? "" : "signup"); return; } S.guest = false; UI.sheet = null; UI.stack = []; UI.start = S.session ? "" : "signup"; rerender(); }}>${S.session && !isSeller() ? "Voir mon adhésion" : "Rejoindre Force Chrétienne"}</button>
      ${!S.session && html`<button class="btn btn-line btn-block" onClick=${() => { if (JOYAU_MODE) { goFC("login"); return; } S.guest = false; UI.sheet = null; UI.stack = []; UI.start = "login"; rerender(); }}>J'ai déjà un compte</button>`}
      <button class="btn btn-ghost btn-block" onClick=${closeSheet}>Continuer sur Joyau</button>
    </div>
  <//>`;
}

/* ===== Comptes : connexion, création, profil, adhésion ===== */
async function loadMe() {
  if (!S.session) { S.me = null; return; }
  try { S.me = await q(sb.from("profiles").select("*").eq("id", uid()).maybeSingle()); }
  catch (e) { console.error(e); S.me = S.me || null; }
}
async function boot() {
  try { const { data } = await sb.auth.getSession(); S.session = data.session; } catch (e) { console.error(e); }
  await loadMe();
  S.booted = true; rerender();
  openFromUrl(location.search);
  try { navigator.serviceWorker && navigator.serviceWorker.addEventListener("message", e => { if (e.data && e.data.type === "open") openFromUrl(new URL(e.data.url, location.origin).search); }); } catch (e) {}
  sb.auth.onAuthStateChange(async (ev, session) => {
    if (ev === "PASSWORD_RECOVERY") S.recovery = true;
    const changed = (session && session.user.id) !== (S.session && S.session.user.id);
    S.session = session;
    if (changed || ev === "SIGNED_IN" || ev === "USER_UPDATED") { await loadMe(); for (const k in CACHE) delete CACHE[k]; startRealtime(); }
    if (!session) { S.me = null; stopRealtime(); }
    refresh();
  });
  startRealtime();
}
/* Ouvre le bon écran quand on touche une notification (?open=…) */
function openFromUrl(search) {
  const fo = window.FC_OPEN; window.FC_OPEN = null;
  if (/^\/(p|s)\//.test(location.pathname)) {
    try { history.replaceState(null, "", JOYAU_HOME); } catch (e) {}
    if (fo && (fo.p || fo.s)) search = "?" + (fo.p ? "p=" + fo.p : "s=" + fo.s);
    else setTimeout(() => toast("Cette annonce n'est plus disponible."), 600);
  }
  const qs = new URLSearchParams(search || "");
  const pId = qs.get("p"), sId = qs.get("s"), start = qs.get("start");
  if (pId || sId || start) {
    try { history.replaceState(null, "", location.pathname); } catch (e) {}
    if (start === "signup" || start === "login") { if (!S.session) UI.start = start; }
    else if (start === "upgrade") { if (isSeller()) UI.start = "upgrade"; }
    else if (pId) { if (!JOYAU_MODE) { S.guest = S.guest || !isMember(); UI.tab = "joyau"; } UI.stack = []; push("product", { id: pId }); }
    else if (sId) { if (!JOYAU_MODE) { S.guest = S.guest || !isMember(); UI.tab = "joyau"; } UI.stack = []; push("seller", { id: sId }); }
    refresh(); return;
  }
  const v = qs.get("open");
  if (!v) return;
  try { history.replaceState(null, "", location.pathname); } catch (e) {}
  for (const k in CACHE) delete CACHE[k];
  if (v === "shop" && S.me) { UI.stack = []; if (!JOYAU_MODE && !isMember()) { S.guest = true; UI.tab = "joyau"; } push("shop"); refresh(); return; }
  if (!isMember()) { refresh(); return; }
  if (v === "notifs") { UI.stack = []; push("notifs"); }
  else if (v === "admin") { UI.stack = []; if (isAdmin()) push("admin"); }
  else if (v === "network" || v === "home" || v === "opps" || v === "messages") go(v);
  else if (v.startsWith("chat:")) { UI.tab = "messages"; UI.stack = []; if (isDesk()) UI.dkChat = v.slice(5); else push("chat", { id: v.slice(5) }); }
  else if (v.startsWith("profile:")) { UI.stack = []; push("profile", { id: v.slice(8) }); }
  else if (v.startsWith("event:")) { UI.stack = []; push("event", { id: v.slice(6) }); }
  else if (v === "events") { UI.opp = "events"; go("opps"); }
  refresh();
}
let RT = null;
function startRealtime() {
  stopRealtime();
  if (!uid()) return;
  RT = sb.channel("fc-" + uid())
    .on("postgres_changes", { event: "INSERT", schema: "public", table: "messages", filter: "recipient=eq." + uid() }, () => refresh())
    .on("postgres_changes", { event: "INSERT", schema: "public", table: "notifications", filter: "user_id=eq." + uid() }, async p => { if (p.new && /adhésion/.test(p.new.text)) await loadMe(); refresh(); })
    .subscribe();
}
function stopRealtime() { if (RT) { try { sb.removeChannel(RT); } catch (e) {} RT = null; } }
async function signOut() { stopRealtime(); await sb.auth.signOut(); S.session = null; S.me = null; S.guest = false; UI.stack = []; UI.tab = "home"; UI.start = ""; for (const k in CACHE) delete CACHE[k]; refresh(); }

function Welcome() {
  return html`<div class="welcome w-home">
    <div class="hero">
      <span class="halo"></span>
      <span style="position:relative"><${Shield} s=${92} /></span>
      <${Wordmark} />
      <p class="muted" style="position:relative;max-width:320px;line-height:1.55;margin-top:4px">Le réseau des professionnels chrétiens : se connecter, s'entraider, entreprendre et acheter entre membres de confiance.</p>
    </div>
    <div class="col" style="padding:0 20px;gap:8px">
      <div class="feature"><span class="ic"><${Icon} n="users" c="#8E6A1C" /></span><span><b>Un réseau vérifié</b><br /><span class="small muted">Chaque membre est validé avec sa carte de membre d'église.</span></span></div>
      <div class="feature"><span class="ic"><${Icon} n="brief" c="#8E6A1C" /></span><span><b>Emplois, services et affaires</b><br /><span class="small muted">Des offres d'emploi validées par l'administrateur.</span></span></div>
      <div class="feature"><span class="ic" style="background:#FFC93C"><${Bag} s=${26} /></span><span><b>Joyau, la boutique intégrée</b><br /><span class="small muted">Achetez aux membres, commandez sur WhatsApp.</span></span></div>
    </div>
    <div class="col" style="padding:22px 20px 32px;gap:10px;margin-top:auto">
      <button class="btn btn-gold btn-block" style="height:54px" onClick=${() => { UI.start = "signup"; rerender(); }}>Rejoindre Force Chrétienne</button>
      <button class="btn btn-line btn-block" onClick=${() => { UI.start = "login"; rerender(); }}>J'ai déjà un compte</button>
      <button class="btn btn-block" style="background:#FFF7DD;color:#1F3FC4" onClick=${() => { S.guest = true; UI.tab = "joyau"; UI.start = ""; rerender(); }}><${Bag} s=${22} /> Découvrir Joyau sans compte</button>
    </div>
  </div>`;
}

function AuthHead({ onBack }) {
  return html`<div class="ov-head" style="position:static;border:0"><button class="icon-btn" aria-label="Retour" onClick=${onBack || (() => { UI.start = ""; rerender(); })}><${Icon} n="back" /></button></div>`;
}

function Login() {
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const [forgot, setForgot] = useState(false);
  const [sent, setSent] = useState(false);
  const submit = async e => {
    e.preventDefault(); setErr("");
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) { setErr("Saisissez une adresse e-mail valide."); return; }
    if (forgot) {
      setBusy(true);
      try { await q(sb.auth.resetPasswordForEmail(email.trim(), { redirectTo: location.origin + location.pathname })); setSent(true); } catch (x) { setErr(errText(x)); }
      setBusy(false); return;
    }
    if (!pw) { setErr("Saisissez votre mot de passe."); return; }
    setBusy(true);
    try { await q(sb.auth.signInWithPassword({ email: email.trim(), password: pw })); UI.start = ""; UI.tab = "home"; S.guest = false; }
    catch (x) { setErr(errText(x)); }
    setBusy(false);
  };
  return html`<div class="welcome">
    <${AuthHead} onBack=${forgot ? () => { setForgot(false); setSent(false); setErr(""); } : null} />
    <form class="col" style="padding:8px 20px 32px;gap:16px" onSubmit=${submit}>
      <span class="row"><${Shield} s=${46} /><span class="brand-name" style="font-size:18px">FORCE<br />CHRÉTIENNE</span></span>
      <h1 style="font-size:28px">${forgot ? "Mot de passe oublié" : "Heureux de vous revoir"}</h1>
      ${forgot && html`<p class="muted" style="line-height:1.5">Entrez votre e-mail : vous recevrez un lien pour choisir un nouveau mot de passe.</p>`}
      <${Field} label="E-mail"><input id="login-email" class="input" type="email" autocomplete="email" value=${email} onInput=${e => setEmail(e.target.value)} placeholder="nom@exemple.com" /><//>
      ${!forgot && html`<${Field} label="Mot de passe"><input id="login-pw" class="input" type="password" autocomplete="current-password" value=${pw} onInput=${e => setPw(e.target.value)} /><//>`}
      ${err && html`<span class="err-msg">${err}</span>`}
      ${sent ? html`<div class="demo-note" style="background:var(--ok-soft);color:var(--ok)"><b>E-mail envoyé.</b> Ouvrez le lien reçu (pensez aux courriers indésirables) pour choisir votre nouveau mot de passe.</div>`
        : html`<${Busy} on=${busy} type="submit" cls="btn btn-ink btn-block">${forgot ? "Recevoir le lien" : "Se connecter"}<//>`}
      ${!forgot && html`<button type="button" class="link" style="align-self:center" onClick=${() => { setForgot(true); setErr(""); }}>Mot de passe oublié ?</button>`}
      ${!forgot && html`<p class="small muted center">Pas encore membre ? <button type="button" class="link" onClick=${() => { UI.start = "signup"; rerender(); }}>Créer mon compte</button></p>`}
    </form>
  </div>`;
}

function NewPassword() {
  const [pw, setPw] = useState(""); const [pw2, setPw2] = useState(""); const [err, setErr] = useState(""); const [busy, setBusy] = useState(false);
  const submit = async e => {
    e.preventDefault();
    if (pw.length < 8) { setErr("8 caractères minimum."); return; }
    if (pw !== pw2) { setErr("Les deux mots de passe ne correspondent pas."); return; }
    setBusy(true);
    try { await q(sb.auth.updateUser({ password: pw })); S.recovery = false; toast("Mot de passe modifié."); refresh(); } catch (x) { setErr(errText(x)); }
    setBusy(false);
  };
  return html`<div class="welcome"><form class="col" style="padding:40px 20px;gap:16px" onSubmit=${submit}>
    ${JOYAU_MODE ? html`<${JoyauLogo} />` : html`<${Shield} s=${52} />`}<h1 style="font-size:26px">Nouveau mot de passe</h1>
    <${Field} label="Nouveau mot de passe" hint="8 caractères minimum"><input id="np-1" class="input" type="password" autocomplete="new-password" value=${pw} onInput=${e => setPw(e.target.value)} /><//>
    <${Field} label="Confirmer"><input id="np-2" class="input" type="password" autocomplete="new-password" value=${pw2} onInput=${e => setPw2(e.target.value)} /><//>
    ${err && html`<span class="err-msg">${err}</span>`}
    <${Busy} on=${busy} type="submit" cls=${JOYAU_MODE ? "btn btn-j btn-block" : "btn btn-gold btn-block"}>Enregistrer<//>
  </form></div>`;
}

/* Étape 1 : créer le compte (e-mail + mot de passe) */
function Signup() {
  const [email, setEmail] = useState(""); const [pw, setPw] = useState(""); const [pw2, setPw2] = useState("");
  const [err, setErr] = useState(""); const [busy, setBusy] = useState(false); const [check, setCheck] = useState(false);
  const submit = async e => {
    e.preventDefault(); setErr("");
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) { setErr("Saisissez une adresse e-mail valide."); return; }
    if (pw.length < 8) { setErr("Le mot de passe doit contenir au moins 8 caractères."); return; }
    if (pw !== pw2) { setErr("Les deux mots de passe ne correspondent pas."); return; }
    setBusy(true);
    try {
      const d = await q(sb.auth.signUp({ email: email.trim(), password: pw, options: { emailRedirectTo: location.origin + location.pathname } }));
      if (d.user && d.user.identities && d.user.identities.length === 0) setErr("Un compte existe déjà avec cet e-mail. Connectez-vous.");
      else if (!d.session) setCheck(true);
      else { UI.start = ""; }
    } catch (x) { setErr(errText(x)); }
    setBusy(false);
  };
  if (check) return html`<div class="welcome"><${AuthHead} /><div class="col" style="padding:8px 20px 32px;gap:16px;align-items:center;text-align:center">
    <span style="width:96px;height:96px;border-radius:30px;background:var(--gold-soft);display:flex;align-items:center;justify-content:center"><${Icon} n="mail" s=${46} c="#8E6A1C" /></span>
    <h1 style="font-size:26px">Confirmez votre e-mail</h1>
    <p class="muted" style="line-height:1.55;max-width:330px">Nous avons envoyé un lien à <b style="color:var(--ink)">${email}</b>. Ouvrez-le pour activer votre compte, puis connectez-vous pour compléter votre profil. Pensez à vérifier les courriers indésirables.</p>
    <button class="btn btn-gold btn-block" onClick=${() => { UI.start = "login"; rerender(); }}>J'ai confirmé, me connecter</button>
  </div></div>`;
  return html`<div class="welcome">
    <${AuthHead} />
    <form class="col" style="padding:8px 20px 32px;gap:16px" onSubmit=${submit}>
      <div class="progress"><span class="on"></span><span></span><span></span><span></span></div>
      <h1 style="font-size:27px">Créer mon compte</h1>
      <p class="muted" style="line-height:1.5">Ensuite, vous compléterez votre profil et votre carte de membre. Votre adhésion sera validée par l'administrateur.</p>
      <${Field} label="E-mail" req><input id="su-email" class="input" type="email" autocomplete="email" value=${email} onInput=${e => setEmail(e.target.value)} placeholder="nom@exemple.com" /><//>
      <${Field} label="Mot de passe" req hint="8 caractères minimum"><input id="su-pw" class="input" type="password" autocomplete="new-password" value=${pw} onInput=${e => setPw(e.target.value)} /><//>
      <${Field} label="Confirmer le mot de passe" req><input id="su-pw2" class="input" type="password" autocomplete="new-password" value=${pw2} onInput=${e => setPw2(e.target.value)} /><//>
      ${err && html`<span class="err-msg">${err}</span>`}
      <${Busy} on=${busy} type="submit" style="height:54px">Continuer<//>
      <p class="small muted center">Déjà membre ? <button type="button" class="link" onClick=${() => { UI.start = "login"; rerender(); }}>Se connecter</button></p>
    </form>
  </div>`;
}

/* Étapes 2 à 4 : profil, église et carte de membre (compte déjà créé) */
function ProfileSetup({ redo, upgrade }) {
  const me = S.me || {};
  const [step, setStep] = useState(redo ? 1 : 0);
  const [f, setF] = useState({ nom: me.nom || "", prenoms: me.prenoms || "", naissance: me.naissance || "", profession: me.profession || "", secteur: me.secteur || "", entreprise: me.entreprise || "", eglise: me.eglise || "", assemblee: me.assemblee || "", ville: me.ville || "", tel: me.tel || "", whatsapp: me.whatsapp || "", accept: !!redo });
  const [photo, setPhoto] = useState(null); const [photoPrev, setPhotoPrev] = useState(me.photo_url || "");
  const [carteMode, setCarteMode] = useState("photos");
  const [carte, setCarte] = useState(null); const [cartePrev, setCartePrev] = useState("");
  const [verso, setVerso] = useState(null); const [versoPrev, setVersoPrev] = useState("");
  const [pdf, setPdf] = useState(null);
  const [errs, setErrs] = useState({}); const [busy, setBusy] = useState(false);
  const set = k => e => setF(Object.assign({}, f, { [k]: e.target.type === "checkbox" ? e.target.checked : e.target.value }));
  const need = [["nom", "prenoms", "naissance", "photo"], ["profession", "secteur", "eglise", "assemblee", "carte"], ["tel", "accept"]];
  const next = async () => {
    const e = {};
    need[step].forEach(k => {
      if (k === "photo") { if (!photo && !photoPrev) e.photo = "Ajoutez une photo de profil."; }
      else if (k === "carte") {
        if (carteMode === "pdf") { if (!pdf) e.carte = "Ajoutez le fichier PDF de votre carte de membre (recto et verso)."; }
        else if (!carte || !verso) e.carte = !carte && !verso ? "Ajoutez les photos du recto et du verso de votre carte." : !carte ? "Ajoutez la photo du recto de votre carte." : "Ajoutez la photo du verso de votre carte.";
      }
      else if (k === "accept") { if (!f.accept) e.accept = "Veuillez accepter la charte pour continuer."; }
      else if (k === "tel") { if (String(f.tel || "").replace(/\D/g, "").length < 8) e.tel = f.tel.trim() ? "Numéro de téléphone incomplet." : "Le téléphone est obligatoire."; }
      else if (!String(f[k] || "").trim()) e[k] = "Ce champ est obligatoire.";
    });
    setErrs(e);
    if (Object.keys(e).length) return;
    if (step < 2) { setStep(step + 1); try { window.scrollTo(0, 0); } catch (x) {} return; }
    setBusy(true);
    try {
      let photo_url = me.photo_url || "";
      if (photo) photo_url = publicUrl("avatars", await uploadFile("avatars", photo, "photo"));
      let carte_path = me.carte_path || "", carte_verso_path = me.carte_verso_path || "";
      if (carteMode === "pdf" && pdf) { carte_path = await uploadRaw("cards", pdf, "carte", "pdf", "application/pdf"); carte_verso_path = ""; }
      else if (carte && verso) { carte_path = await uploadFile("cards", carte, "carte-recto"); carte_verso_path = await uploadFile("cards", verso, "carte-verso"); }
      const row = { id: uid(), account_type: "member", nom: f.nom.trim().toUpperCase(), prenoms: f.prenoms.trim(), naissance: f.naissance || null, profession: f.profession.trim(), secteur: f.secteur.trim(), entreprise: f.entreprise.trim(), eglise: f.eglise.trim(), assemblee: f.assemblee.trim(), ville: f.ville.trim(), tel: f.tel.trim(), whatsapp: f.whatsapp.trim(), mail: S.session.user.email, photo_url, carte_path, carte_verso_path };
      if (S.me) await q(sb.from("profiles").update(row).eq("id", uid()));
      else await q(sb.from("profiles").insert(row));
      await loadMe(); UI.start = ""; S.guest = false; refresh();
      toast(isMember() ? "Bienvenue !" : "Candidature envoyée.");
    } catch (x) { fail(x); }
    setBusy(false);
  };
  const titles = ["Qui êtes-vous ?", "Votre vie pro et votre église", "Vos coordonnées"];
  return html`<div class="welcome">
    <div class="ov-head"><button class="icon-btn" aria-label=${step ? "Étape précédente" : "Se déconnecter"} onClick=${() => { if (step > (redo ? 1 : 0)) setStep(step - 1); else if (upgrade) { UI.start = ""; S.guest = true; UI.tab = "joyau"; rerender(); } else signOut(); }}><${Icon} n=${step > (redo ? 1 : 0) ? "back" : upgrade ? "close" : "logout"} /></button><h1>${redo ? "Mettre à jour mon adhésion" : upgrade ? "Rejoindre Force Chrétienne · " + (step + 1) + "/3" : "Mon profil · étape " + (step + 2) + " sur 4"}</h1></div>
    <div class="col" style="padding:16px 20px 36px;gap:16px">
      <div class="progress"><span class="on"></span>${[0, 1, 2].map(i => html`<span key=${i} class=${i <= step ? "on" : ""}></span>`)}</div>
      <h2 style="font-size:25px">${titles[step]}</h2>
      ${upgrade && step === 0 && html`<div class="demo-note" style="background:var(--gold-soft);color:#5B4612">Votre boutique Joyau reste ouverte. Après validation de votre carte de membre, vous accéderez au réseau et vos produits porteront le badge <b>Membre vérifié</b>.</div>`}
      ${step === 0 && html`
        <${Field} label="Nom" req err=${errs.nom}><input id="pf-nom" class=${"input" + (errs.nom ? " err" : "")} value=${f.nom} onInput=${set("nom")} placeholder="KOUADIO" autocomplete="family-name" /><//>
        <${Field} label="Prénoms" req err=${errs.prenoms}><input id="pf-prenoms" class=${"input" + (errs.prenoms ? " err" : "")} value=${f.prenoms} onInput=${set("prenoms")} placeholder="Ulrich Emmanuel" autocomplete="given-name" /><//>
        <${Field} label="Date de naissance" req err=${errs.naissance}><input id="pf-naissance" type="date" class=${"input" + (errs.naissance ? " err" : "")} value=${f.naissance} onInput=${set("naissance")} /><//>
        <${Field} label="Photo de profil" req err=${errs.photo}><${Upload} id="pf-photo" label="Ajouter votre photo" sub="Visage bien visible, de face" preview=${photoPrev} max=${500} onFile=${(b, u) => { setPhoto(b); setPhotoPrev(u); }} /><//>`}
      ${step === 1 && html`
        ${redo && html`<div class="demo-note" style="background:var(--warn-soft);color:var(--warn)">Votre adhésion n'a pas pu être validée. Vérifiez vos informations et envoyez le recto et le verso de votre carte de membre à jour.</div>`}
        <${Field} label="Profession" req err=${errs.profession}><input id="pf-profession" class=${"input" + (errs.profession ? " err" : "")} value=${f.profession} onInput=${set("profession")} placeholder="Ex. Entrepreneur, Responsable commercial" /><//>
        <${Field} label="Domaine d'activité" req err=${errs.secteur} hint="Votre domaine : un entrepreneur dans quoi ? Choisissez dans la liste ou écrivez-le."><${SecteurInput} id="pf-secteur" value=${f.secteur} onInput=${set("secteur")} err=${errs.secteur} /><//>
        <${Field} label="Entreprise / Administration" hint="Entreprise privée, administration publique, ONG ou activité indépendante. Facultatif."><input id="pf-entreprise" class="input" value=${f.entreprise} onInput=${set("entreprise")} placeholder="Ex. Groupe Horizon, Ministère de la Santé…" /><//>
        <${Field} label="Église" req err=${errs.eglise}><input id="pf-eglise" class=${"input" + (errs.eglise ? " err" : "")} value=${f.eglise} onInput=${set("eglise")} placeholder="Église Évangélique Bethel" /><//>
        <${Field} label="Assemblée" req err=${errs.assemblee}><input id="pf-assemblee" class=${"input" + (errs.assemblee ? " err" : "")} value=${f.assemblee} onInput=${set("assemblee")} placeholder="Assemblée de Cocody Angré" /><//>
        <${Field} label="Carte de membre" req err=${errs.carte} hint="Carte à jour, signée par l'autorité ecclésiastique. Seuls les administrateurs la voient.">
          <div class="seg" style="margin-bottom:4px"><button type="button" class=${carteMode === "photos" ? "on" : ""} onClick=${() => { setCarteMode("photos"); setErrs(Object.assign({}, errs, { carte: "" })); }}>Photos recto / verso</button><button type="button" class=${carteMode === "pdf" ? "on" : ""} onClick=${() => { setCarteMode("pdf"); setErrs(Object.assign({}, errs, { carte: "" })); }}>Fichier PDF</button></div>
          ${carteMode === "photos" ? html`<div class="col" style="gap:8px">
            <${Upload} id="pf-carte" icon="card" label="Recto de la carte" done="Recto ajouté · changer" sub="Face avant, lisible, sans reflet" preview=${cartePrev} max=${1400} onFile=${(b, u) => { setCarte(b); setCartePrev(u); }} />
            <${Upload} id="pf-carte-verso" icon="card" label="Verso de la carte" done="Verso ajouté · changer" sub="Face arrière, avec la signature" preview=${versoPrev} max=${1400} onFile=${(b, u) => { setVerso(b); setVersoPrev(u); }} />
          </div>` : html`<div class="col" style="gap:8px">
            <div class="demo-note" style="background:var(--gold-soft);color:#5B4612"><b>Important :</b> le fichier PDF doit contenir le recto et le verso de votre carte de membre.</div>
            <${PdfUpload} id="pf-carte-pdf" label="Choisir le fichier PDF" sub="Recto et verso · 6 Mo maximum" file=${pdf} onFile=${setPdf} />
          </div>`}
        <//>`}
      ${step === 2 && html`
        <p class="muted small">Le téléphone est obligatoire. La ville et le WhatsApp sont facultatifs, mais utiles pour que les membres vous joignent.</p>
        <${Field} label="Ville"><input id="pf-ville" class="input" value=${f.ville} onInput=${set("ville")} placeholder="Abidjan" /><//>
        <${Field} label="Téléphone" req err=${errs.tel}><input id="pf-tel" class=${"input" + (errs.tel ? " err" : "")} type="tel" inputmode="tel" autocomplete="tel" value=${f.tel} onInput=${set("tel")} placeholder="07 00 00 00 00" /><//>
        <${Field} label="WhatsApp" hint="Indispensable pour vendre sur Joyau : les commandes arrivent sur ce numéro."><input id="pf-wa" class="input" inputmode="tel" value=${f.whatsapp} onInput=${set("whatsapp")} placeholder="07 00 00 00 00" /><//>
        <label class="row" style="align-items:flex-start;gap:10px;font-size:14px;line-height:1.5"><input id="pf-accept" type="checkbox" checked=${f.accept} onChange=${set("accept")} style="width:20px;height:20px;margin-top:2px;accent-color:#B8892B" /><span>J'adhère à la charte de Force Chrétienne : respect, honnêteté dans les affaires et bienveillance entre membres.</span></label>
        ${errs.accept && html`<span class="err-msg">${errs.accept}</span>`}`}
      <${Busy} on=${busy} style="height:54px;margin-top:6px" onClick=${next}>${step < 2 ? "Continuer" : redo ? "Renvoyer ma demande" : "Envoyer ma candidature"}<//>
      <p class="tiny muted center">Les champs marqués <b style="color:var(--gold-ink)">*</b> sont obligatoires.</p>
    </div>
  </div>`;
}

function Pending() {
  const me = S.me;
  const [busy, setBusy] = useState(false);
  const check = async () => { setBusy(true); await loadMe(); setBusy(false); if (isMember()) { toast("Adhésion validée. Bienvenue !"); UI.tab = "home"; } else toast("Toujours en cours de vérification."); refresh(); };
  return html`<div class="welcome">
    <div class="hero" style="padding-top:56px">
      <span class="halo"></span>
      <span style="position:relative;width:96px;height:96px;border-radius:30px;background:var(--gold-soft);display:flex;align-items:center;justify-content:center"><${Icon} n="shield" s=${46} c="#8E6A1C" /></span>
      <h1 style="position:relative;font-size:26px">Candidature envoyée</h1>
      <p class="muted" style="position:relative;max-width:330px;line-height:1.55">Merci ${me.prenoms.split(" ")[0]} ! Un administrateur vérifie votre carte de membre. Vous recevrez une notification dès que votre compte sera validé.</p>
    </div>
    <div class="col" style="padding:0 20px;gap:10px">
      <div class="card row"><${Avatar} p=${me} size=${52} /><span class="grow"><b>${fullName(me)}</b><br /><span class="small muted">${me.profession} · ${me.eglise}</span></span><span class="pill pill-warn">En attente</span></div>
      <${PushCard} title="Soyez prévenu de la validation" text="Recevez une notification sur ce téléphone dès que l'administrateur aura validé votre adhésion, même si l'application est fermée." />
      <div class="feature"><span class="ic" style="background:#FFC93C"><${Bag} s=${24} /></span><span class="grow"><b>En attendant, faites vos achats</b><br /><span class="small muted">Joyau est ouvert à tous.</span></span></div>
    </div>
    <div class="col" style="padding:22px 20px 32px;gap:10px;margin-top:auto">
      <button class="btn btn-block" style="background:#FFC93C;color:#0B1B3F" onClick=${() => { S.guest = true; UI.tab = "joyau"; rerender(); }}>Aller sur Joyau</button>
      <${Busy} on=${busy} cls="btn btn-line btn-block" onClick=${check}><${Icon} n="refresh" s=${18} />Vérifier l'état de ma demande<//>
      <button class="link" style="align-self:center;margin-top:4px" onClick=${signOut}>Se déconnecter</button>
    </div>
  </div>`;
}

/* ===== Réseau social : fil, réseau, profils, messagerie, notifications ===== */
const fetchUnread = async () => {
  if (!isMember()) return { notifs: 0, msgs: 0 };
  const [n, m] = await Promise.all([
    sb.from("notifications").select("id", { count: "exact", head: true }).eq("user_id", uid()).eq("read", false),
    sb.from("messages").select("id", { count: "exact", head: true }).eq("recipient", uid()).is("read_at", null)
  ]);
  return { notifs: n.count || 0, msgs: m.count || 0 };
};
function useUnread() { return useData("unread", fetchUnread).data || { notifs: 0, msgs: 0 }; }

function TopBar() {
  const u = useUnread();
  return html`<header class="topbar">
    <button class="brand grow" style="border:0;background:none;padding:0;text-align:left;color:inherit" aria-label="Accueil Force Chrétienne" onClick=${() => go("home")}><${Shield} s=${36} /><span class="brand-name">FORCE CHRÉTIENNE<small>RAYONNER ENSEMBLE</small></span></button>
    <button class="icon-btn" aria-label=${"Notifications" + (u.notifs ? ", " + u.notifs + " nouvelles" : "")} onClick=${() => push("notifs")}><${Icon} n="bell" s=${21} />${u.notifs ? html`<span class="badge">${u.notifs}</span>` : ""}</button>
    <button style="border:0;background:none;padding:0" aria-label="Mon profil" onClick=${() => push("profile", { id: uid() })}><${Avatar} p=${S.me} size=${40} /></button>
  </header>`;
}

/* ---------- Fil ---------- */
const POST_SEL = "*, author_p:profiles!posts_author_fkey(" + PROFILE_COLS + "), post_likes(user_id), comments(count), ev:events(id,title,kind,starts_at,ends_at,mode,place,city,capacity,event_attendees(user_id))";
function PostCard({ p }) {
  const [open, setOpen] = useState(false);
  const [txt, setTxt] = useState("");
  const [menu, setMenu] = useState(false);
  const [ce, setCe] = useState(null); const [ceTxt, setCeTxt] = useState("");
  const saveCe = async e => { e.preventDefault(); if (!ceTxt.trim()) return; try { await q(sb.from("comments").update({ text: ceTxt.trim(), edited: true }).eq("id", ce)); setCe(null); refresh(); toast("Commentaire modifié."); } catch (x) { fail(x); } };
  const delCe = c => openSheet("confirm", { title: "Supprimer ce commentaire ?", text: "Il disparaîtra pour tous les membres.", ok: "Supprimer", fn: async () => { await q(sb.from("comments").delete().eq("id", c.id)); toast("Commentaire supprimé."); } });
  const comments = useData("comments:" + p.id + (open ? "" : ":closed"), () => open ? q(sb.from("comments").select("*, author_p:profiles!comments_author_fkey(" + PROFILE_COLS + ")").eq("post_id", p.id).order("created_at")) : Promise.resolve([]), [open]);
  const m = p.author_p;
  const liked = (p.post_likes || []).some(l => l.user_id === uid());
  const nLikes = (p.post_likes || []).length;
  const nCom = p.comments && p.comments[0] ? p.comments[0].count : 0;
  const like = async () => { try { if (liked) await q(sb.from("post_likes").delete().eq("post_id", p.id).eq("user_id", uid())); else await q(sb.from("post_likes").insert({ post_id: p.id, user_id: uid() })); refresh(); } catch (e) { fail(e); } };
  const send = async e => { e.preventDefault(); if (!txt.trim()) return; try { await q(sb.from("comments").insert({ post_id: p.id, author: uid(), text: txt.trim() })); setTxt(""); refresh(); } catch (x) { fail(x); } };
  const del = () => openSheet("confirm", { title: "Supprimer cette publication ?", text: "Elle disparaîtra du fil pour tous les membres.", ok: "Supprimer", fn: async () => { await q(sb.from("posts").delete().eq("id", p.id)); toast("Publication supprimée."); } });
  const share = () => { const t = p.text + "\n\n— " + fullName(m) + " sur Force Chrétienne"; if (navigator.share) navigator.share({ text: t }).catch(() => {}); else if (navigator.clipboard) navigator.clipboard.writeText(t).then(() => toast("Texte copié.")); };
  return html`<article class="post">
    <div class="row">
      <button style="border:0;background:none;padding:0" aria-label=${"Profil de " + fullName(m)} onClick=${() => push("profile", { id: p.author })}><${Avatar} p=${m} size=${46} /></button>
      <span class="grow" style="min-width:0"><b style="font-size:15px">${fullName(m)}</b><${Verified} /><br /><span class="tiny muted">${jobLine(m)} · ${ago(p.created_at)}</span></span>
      ${p.kind !== "Publication" && html`<span class="pill pill-gold">${p.kind}</span>`}
      ${p.author === uid() && !p.event_id && html`<button class="icon-btn" style="width:34px;height:34px;background:none" aria-label="Modifier la publication" onClick=${() => push("compose", { edit: p })}><${Icon} n="edit" s=${17} c="#63666F" /></button>`}
      ${(p.author === uid() || isAdmin()) && !p.event_id && html`<button class="icon-btn" style="width:34px;height:34px;background:none" aria-label="Supprimer la publication" onClick=${del}><${Icon} n="trash" s=${17} c="#63666F" /></button>`}
    </div>
    <p class="txt">${p.text}</p>
    ${p.ev && html`<button class="ev-mini" onClick=${() => push("event", { id: p.ev.id })}><${EvDate} d=${p.ev.starts_at} /><span class="grow col" style="gap:3px;min-width:0;text-align:left"><b class="small">${evDay(p.ev.starts_at)} · ${evTime(p.ev)}</b><span class="tiny muted">${evPlace(p.ev) || "Lieu à préciser"} · ${evCount(p.ev)} participant${evCount(p.ev) > 1 ? "s" : ""}</span></span><span class="btn btn-gold btn-sm" style="flex:none">${evPast(p.ev) ? "Voir" : evGoing(p.ev) ? "J'y vais" : "Je participe"}</span></button>`}
    ${p.image_url && html`<div class="media"><img src=${p.image_url} alt="Photo jointe à la publication" loading="lazy" /></div>`}
    <div class="row tiny muted" style="margin-top:10px;justify-content:space-between"><span>${nLikes} j'aime</span><span>${nCom} commentaire${nCom > 1 ? "s" : ""}</span></div>
    <div class="acts">
      <button class=${liked ? "on" : ""} onClick=${like} aria-pressed=${liked}><${Icon} n="like" s=${19} fill=${liked ? "#F7EED6" : "none"} />J'aime</button>
      <button onClick=${() => setOpen(!open)}><${Icon} n="comment" s=${19} />Commenter</button>
      <button onClick=${share}><${Icon} n="share" s=${19} />Partager</button>
    </div>
    ${open && html`<div class="col" style="gap:10px;margin-top:8px">
      ${comments.loading && html`<span class="small muted">Chargement…</span>`}
      ${(comments.data || []).map(c => html`<div key=${c.id} class="row" style="align-items:flex-start"><${Avatar} p=${c.author_p} size=${32} /><span class="grow col" style="gap:4px;min-width:0">
        ${ce === c.id ? html`<form class="col" style="gap:6px" onSubmit=${saveCe}><textarea id=${"ce-" + c.id} class="input" style="min-height:70px;font-size:14px" value=${ceTxt} onInput=${e => setCeTxt(e.target.value)}></textarea><span class="row" style="gap:12px"><button class="link" style="font-size:13px">Enregistrer</button><button type="button" class="link" style="font-size:13px;color:var(--muted)" onClick=${() => setCe(null)}>Annuler</button></span></form>`
          : html`<span style="background:var(--soft);border-radius:4px 14px 14px 14px;padding:8px 12px"><b class="small">${fullName(c.author_p)}</b> <span class="tiny muted">${ago(c.created_at)}${c.edited ? " · modifié" : ""}</span><br /><span style="font-size:14px;line-height:1.5;white-space:pre-wrap">${c.text}</span></span>
          ${(c.author === uid() || isAdmin()) && html`<span class="row" style="gap:14px;padding-left:12px">${c.author === uid() && html`<button class="link" style="font-size:12.5px" onClick=${() => { setCe(c.id); setCeTxt(c.text); }}>Modifier</button>`}<button class="link" style="font-size:12.5px;color:#B91C1C" onClick=${() => delCe(c)}>Supprimer</button></span>`}`}
      </span></div>`)}
      <form class="row" onSubmit=${send}><${Avatar} p=${S.me} size=${32} /><input id=${"cm-" + p.id} class="input" style="height:42px;border-radius:999px" value=${txt} onInput=${e => setTxt(e.target.value)} placeholder="Écrire un commentaire…" /><button class="send" style="width:42px;height:42px" aria-label="Envoyer le commentaire"><${Icon} n="send" s=${18} c="#23262D" /></button></form>
    </div>`}
  </article>`;
}

function HomeTab() {
  const posts = useData("posts", () => q(sb.from("posts").select(POST_SEL).order("created_at", { ascending: false }).limit(40)));
  const job = useData("home-job", () => q(sb.from("jobs").select("*").eq("status", "online").order("created_at", { ascending: false }).limit(1)));
  const list = posts.data || [];
  const jobBlock = html`${job.data && job.data[0] && html`<section style="padding:16px;border-bottom:8px solid var(--soft);margin:0 -16px">
      <div class="row" style="justify-content:space-between;margin-bottom:10px"><b class="kind-tag">Offre d'emploi validée</b><button class="link" onClick=${() => { UI.opp = "jobs"; go("opps"); }}>Toutes les offres</button></div>
      <${JobCard} j=${job.data[0]} />
    </section>`}`;
  return html`<div class="page">
    <div style="padding-top:14px">
      <button class="composer" onClick=${() => push("compose")}><${Avatar} p=${S.me} size=${40} /><span class="ph">Partagez une réussite, une offre, un témoignage…</span><${Icon} n="photo" c="#8E6A1C" /></button>
    </div>
    <div class="row" style="margin-top:12px;gap:8px">
      <button class="btn btn-ghost btn-sm grow" onClick=${() => push("compose", { kind: "Témoignage" })}><${Icon} n="star" s=${17} c="#8E6A1C" />Témoignage</button>
      <button class="btn btn-ghost btn-sm grow" onClick=${() => push("jobForm")}><${Icon} n="brief" s=${17} c="#8E6A1C" />Emploi</button>
      <button class="btn btn-ghost btn-sm grow" onClick=${() => push("eventForm")}><${Icon} n="calendar" s=${17} c="#8E6A1C" />Événement</button>
    </div>
    ${S.me && !S.me.secteur && html`<div class="card row" style="margin-top:12px;gap:12px;background:var(--gold-soft);border-color:var(--gold-line)"><span class="ic" style="width:40px;height:40px;border-radius:12px;background:#fff;display:flex;align-items:center;justify-content:center;flex:none"><${Icon} n="brief" s=${20} c="#8E6A1C" /></span><span class="grow small" style="line-height:1.45"><b>Complétez votre profil</b><br />Indiquez votre domaine d'activité pour que les membres sachent ce que vous faites.</span><button class="btn btn-ink btn-sm" onClick=${() => push("editProfile")}>Compléter</button></div>`}
    ${!UI.pushHidden && html`<div style="margin-top:12px;position:relative"><${PushCard} compact onDone=${() => { UI.pushHidden = true; }} /></div>`}
    ${posts.loading && !list.length && html`<${Loading} />`}
    ${list.slice(0, 2).map(p => html`<${PostCard} key=${p.id} p=${p} />`)}
    ${list.slice(2, 4).map(p => html`<${PostCard} key=${p.id} p=${p} />`)}
    ${!isDesk() && jobBlock}
    ${list.slice(4).map(p => html`<${PostCard} key=${p.id} p=${p} />`)}
    ${!posts.loading && !list.length && html`<${Empty} icon="star" title="Soyez le premier à publier" text="Présentez-vous, partagez un témoignage ou une opportunité : le fil de Force Chrétienne commence avec vous." />`}
    ${list.length > 0 && html`<p class="center tiny muted" style="padding:24px 0">Vous êtes à jour. Que Dieu bénisse votre journée, ${S.me.prenoms.split(" ")[0]} !</p>`}
  </div>`;
}

function Compose({ kind: k0, edit }) {
  const e0 = edit || {};
  const [kind, setKind] = useState(e0.kind || k0 || "Publication");
  const [text, setText] = useState(e0.text || "");
  const [img, setImg] = useState(null); const [prev, setPrev] = useState(e0.image_url || "");
  const [busy, setBusy] = useState(false);
  const publish = async () => {
    if (!text.trim()) return;
    setBusy(true);
    try {
      const image_url = img ? publicUrl("posts", await uploadFile("posts", img, "post")) : (edit ? prev : "");
      if (edit) { await q(sb.from("posts").update({ kind, text: text.trim(), image_url }).eq("id", edit.id)); back(); refresh(); toast("Publication modifiée."); }
      else { await q(sb.from("posts").insert({ author: uid(), kind, text: text.trim(), image_url })); UI.stack = []; UI.tab = "home"; refresh(); toast("Publication en ligne."); }
    } catch (e) { fail(e); }
    setBusy(false);
  };
  return html`<div class="overlay">
    <${OvHead} title=${edit ? "Modifier la publication" : "Nouvelle publication"} right=${html`<${Busy} on=${busy} cls="btn btn-gold btn-sm" disabled=${!text.trim()} onClick=${publish}>${edit ? "Enregistrer" : "Publier"}<//>`} />
    <div class="ov-body col" style="gap:16px">
      <div class="row"><${Avatar} p=${S.me} size=${46} /><span><b>${fullName(S.me)}</b><br /><span class="tiny muted">Visible par tous les membres</span></span></div>
      <div class="chips" style="margin:0;padding:0">${["Publication", "Témoignage", "Annonce"].concat(e0.kind === "Événement" ? ["Événement"] : []).map(x => html`<button key=${x} class=${"chip" + (x === kind ? " on" : "")} onClick=${() => setKind(x)}>${x}</button>`)}</div>
      <textarea id="compose-text" class="input" style="min-height:170px;font-size:16.5px;border:0;padding:4px 0" value=${text} onInput=${e => setText(e.target.value)} placeholder=${kind === "Témoignage" ? "Racontez ce que Dieu a fait dans votre vie professionnelle…" : kind === "Événement" ? "Quoi, où, quand ? Comment s'inscrire ?" : "De quoi voulez-vous parler ?"}></textarea>
      ${prev ? html`<div style="position:relative"><img src=${prev} alt="Aperçu" style="width:100%;border-radius:16px;display:block" /><button class="icon-btn" aria-label="Retirer la photo" style="position:absolute;top:8px;right:8px;background:#fff" onClick=${() => { setImg(null); setPrev(""); }}><${Icon} n="close" /></button></div>`
        : html`<${Upload} id="compose-img" icon="photo" label="Ajouter une photo" sub="Facultatif" max=${1400} onFile=${(b, u) => { setImg(b); setPrev(u); }} />`}
    </div>
  </div>`;
}

/* ---------- Réseau ---------- */
const fetchConns = () => q(sb.from("connections").select("*").or("requester.eq." + uid() + ",addressee.eq." + uid()));
const fetchMembers = () => q(sb.from("profiles").select(PROFILE_COLS + ",secteur").eq("status", "active").eq("account_type", "member").neq("id", uid()).order("created_at", { ascending: false }).limit(1000));
function connState(conns, id) {
  const c = (conns || []).find(x => (x.requester === id && x.addressee === uid()) || (x.addressee === id && x.requester === uid()));
  if (!c) return { st: "none" };
  if (c.status === "accepted") return { st: "conn", c };
  return { st: c.requester === uid() ? "sent" : "invite", c };
}
async function connect(id) { try { await q(sb.from("connections").insert({ requester: uid(), addressee: id })); toast("Demande envoyée."); refresh(); } catch (e) { fail(e); } }
async function acceptConn(c) { try { await q(sb.from("connections").update({ status: "accepted" }).eq("id", c.id)); toast("Nouvelle relation ajoutée."); refresh(); } catch (e) { fail(e); } }
async function removeConn(c) { try { await q(sb.from("connections").delete().eq("id", c.id)); refresh(); } catch (e) { fail(e); } }

function NetworkTab() {
  const [mode, setMode] = useState(UI.net || "mine");
  const [qq, setQ] = useState(() => { const v = UI.netq || ""; UI.netq = ""; return v; });
  const conns = useData("conns", fetchConns);
  const mem = useData("members", fetchMembers);
  const setM = v => { UI.net = v; setMode(v); };
  const members = mem.data || [];
  const byId = id => members.find(m => m.id === id);
  const cs = conns.data || [];
  const invites = cs.filter(c => c.status === "pending" && c.addressee === uid()).map(c => ({ c, m: byId(c.requester) })).filter(x => x.m);
  const rel = cs.filter(c => c.status === "accepted").map(c => byId(c.requester === uid() ? c.addressee : c.requester)).filter(Boolean);
  const ql = qq.toLowerCase();
  const all = members.filter(m => !ql || [fullName(m), m.profession, m.entreprise, m.eglise, m.assemblee, m.ville].join(" ").toLowerCase().includes(ql));
  return html`<div class="page">
    <div style="padding-top:14px"><div class="seg"><button class=${mode === "mine" ? "on" : ""} onClick=${() => setM("mine")}>Mon réseau</button><button class=${mode === "all" ? "on" : ""} onClick=${() => setM("all")}>Tous les membres</button></div></div>
    ${(conns.loading || mem.loading) && !members.length ? html`<${Loading} />` : mode === "mine" ? html`
      ${invites.length > 0 && html`<div class="section-title"><h2>Invitations</h2><span class="pill pill-gold">${invites.length}</span></div>
        ${invites.map(({ c, m }) => html`<div key=${c.id} class="card row" style="margin-bottom:10px;align-items:flex-start">
          <button style="border:0;background:none;padding:0" onClick=${() => push("profile", { id: m.id })}><${Avatar} p=${m} size=${50} /></button>
          <span class="grow col" style="gap:8px"><span><b>${fullName(m)}</b><br /><span class="small muted">${jobLine(m)}</span></span>
            <span class="row" style="gap:8px"><button class="btn btn-ink btn-sm grow" onClick=${() => acceptConn(c)}>Accepter</button><button class="btn btn-ghost btn-sm grow" onClick=${() => removeConn(c)}>Ignorer</button></span></span>
        </div>`)}`}
      <div class="section-title"><h2>Mes relations</h2><span class="small muted">${rel.length}</span></div>
      ${rel.length ? rel.map(m => html`<${MemberRow} key=${m.id} m=${m} conns=${cs} />`) : html`<${Empty} icon="users" title="Pas encore de relations" text="Parcourez les membres et envoyez vos premières demandes de mise en relation." />`}
      <button class="btn btn-line btn-block" style="margin-top:16px" onClick=${() => setM("all")}>Trouver des membres</button>
    ` : html`
      <div class="search" style="margin-top:14px"><${Icon} n="search" s=${19} c="#63666F" /><input id="net-q" class="input" value=${qq} onInput=${e => setQ(e.target.value)} placeholder="Nom, métier, église, ville…" /></div>
      <p class="small muted" style="margin:12px 0 4px">${all.length} membre${all.length > 1 ? "s" : ""} vérifié${all.length > 1 ? "s" : ""}</p>
      ${all.map(m => html`<${MemberRow} key=${m.id} m=${m} conns=${cs} action />`)}
      ${!all.length && html`<${Empty} icon="search" title=${members.length ? "Aucun membre trouvé" : "Les premiers membres arrivent"} text=${members.length ? "Essayez un autre mot." : "Les membres apparaîtront ici dès que l'administrateur aura validé leur adhésion."} />`}
    `}
  </div>`;
}
function MemberRow({ m, conns, action }) {
  const { st } = connState(conns, m.id);
  return html`<div class="list-row">
    <button style="border:0;background:none;padding:0" onClick=${() => push("profile", { id: m.id })} aria-label=${"Profil de " + fullName(m)}><${Avatar} p=${m} size=${50} /></button>
    <button class="grow" style="border:0;background:none;padding:0;text-align:left;min-width:0" onClick=${() => push("profile", { id: m.id })}><b>${fullName(m)}</b><${Verified} s=${14} /><br /><span class="small muted">${jobLine(m)}</span><br /><span class="tiny muted">${m.eglise}${m.ville ? " · " + m.ville : ""}</span></button>
    ${action && st === "none" ? html`<button class="btn btn-line btn-sm" onClick=${() => connect(m.id)}>Se connecter</button>`
      : action && st === "sent" ? html`<span class="pill pill-grey">En attente</span>`
      : html`<button class="icon-btn" aria-label=${"Écrire à " + fullName(m)} onClick=${() => openChat(m.id)}><${Icon} n="chat" s=${20} /></button>`}
  </div>`;
}

function Profile({ id }) {
  if (id === uid()) return html`<${MyProfile} />`;
  const pr = useData("profile:" + id, () => q(sb.from("profiles").select("*").eq("id", id).maybeSingle()));
  const conns = useData("conns", fetchConns);
  const posts = useData("posts-of:" + id, () => q(sb.from("posts").select(POST_SEL).eq("author", id).order("created_at", { ascending: false }).limit(20)));
  const servs = useData("services-of:" + id, () => q(sb.from("services").select("*").eq("author", id)));
  const prods = useData("products-of:" + id, () => q(sb.from("products").select("*, shops(name,city,whatsapp)").eq("owner", id).eq("status", "online")));
  const m = pr.data;
  if (pr.loading && !m) return html`<div class="overlay"><${OvHead} title="Profil" /><${Loading} /></div>`;
  if (!m) return html`<div class="overlay"><${OvHead} title="Profil" /><${Empty} title="Ce profil n'est pas disponible" /></div>`;
  const cs = connState(conns.data, id);
  return html`<div class="overlay">
    <${OvHead} title=${fullName(m)} />
    <${Cover} p=${m} />
    <div style="padding:0 16px;margin-top:-46px;position:relative" class="col">
      <span style="border:4px solid #fff;border-radius:999px;align-self:flex-start"><${Avatar} p=${m} size=${92} /></span>
      <h2 style="font-size:23px">${fullName(m)}<${Verified} s=${18} /></h2>
      <p class="muted">${m.profession}${m.secteur ? " · " + m.secteur : ""}</p>
      ${m.bio && html`<p style="line-height:1.55;font-size:14.5px">${m.bio}</p>`}
      <div class="col small" style="gap:6px;margin-top:2px">
        ${m.entreprise && html`<span class="row" style="gap:8px"><${Icon} n="brief" s=${17} c="#8E6A1C" />${m.entreprise}</span>`}
        <span class="row" style="gap:8px"><${Icon} n="church" s=${17} c="#8E6A1C" />${m.eglise}, ${m.assemblee}</span>
        ${m.ville && html`<span class="row" style="gap:8px"><${Icon} n="pin" s=${17} c="#8E6A1C" />${m.ville}</span>`}
        ${cs.st === "conn" && (m.whatsapp || m.tel) && html`<span class="row" style="gap:8px"><${Icon} n="phone" s=${17} c="#8E6A1C" />${m.whatsapp || m.tel}</span>`}
      </div>
      <div class="row" style="margin-top:8px">
        ${cs.st === "conn" ? html`<button class="btn btn-ghost btn-sm grow" onClick=${() => openSheet("confirm", { title: "Retirer cette relation ?", text: fullName(m) + " ne fera plus partie de votre réseau.", ok: "Retirer", fn: async () => { await q(sb.from("connections").delete().eq("id", cs.c.id)); } })}><${Icon} n="check" s=${17} />Relation</button>`
          : cs.st === "sent" ? html`<span class="btn btn-ghost btn-sm grow">Demande envoyée</span>`
          : cs.st === "invite" ? html`<button class="btn btn-ink btn-sm grow" onClick=${() => acceptConn(cs.c)}>Accepter l'invitation</button>`
          : html`<button class="btn btn-ink btn-sm grow" onClick=${() => connect(id)}>Se connecter</button>`}
        <button class="btn btn-gold btn-sm grow" onClick=${() => openChat(id)}><${Icon} n="chat" s=${17} />Message</button>
      </div>
    </div>
    <div class="ov-body" style="padding-top:8px">
      ${(servs.data || []).map(s => html`<div key=${s.id} class="card" style="margin-top:12px"><span class="kind-tag">Service proposé</span><p class="bold" style="margin-top:6px">${s.title}</p><p class="small muted" style="margin-top:4px">${s.price}</p></div>`)}
      ${(prods.data || []).length > 0 && html`<div class="j-scope"><div class="section-title"><h2>Sa boutique Joyau</h2></div><div class="pgrid">${prods.data.map(p => html`<${ProductCard} key=${p.id} p=${p} />`)}</div></div>`}
      <div class="section-title"><h2>Publications</h2></div>
      ${(posts.data || []).length ? posts.data.map(p => html`<${PostCard} key=${p.id} p=${p} />`) : html`<p class="small muted">Aucune publication pour l'instant.</p>`}
    </div>
  </div>`;
}

/* ---------- Messagerie ---------- */
const MSG_SEL = "*, s:profiles!messages_sender_fkey(" + PROFILE_COLS + "), r:profiles!messages_recipient_fkey(" + PROFILE_COLS + ")";
function openChat(id) {
  if (!isMember()) { openSheet("join", { what: "La messagerie" }); return; }
  if (isDesk()) { UI.dkChat = id; go("messages"); return; }
  push("chat", { id });
}
function MessagesTab() {
  const [qq, setQ] = useState("");
  const msgs = useData("inbox", () => q(sb.from("messages").select(MSG_SEL).or("sender.eq." + uid() + ",recipient.eq." + uid()).order("created_at", { ascending: false }).limit(800)));
  const convs = [];
  const seen = {};
  (msgs.data || []).forEach(x => {
    const other = x.sender === uid() ? x.r : x.s; if (!other) return;
    if (!seen[other.id]) { seen[other.id] = { other, last: x, unread: 0 }; convs.push(seen[other.id]); }
    if (x.recipient === uid() && !x.read_at) seen[other.id].unread++;
  });
  const list = convs.filter(c => !qq || fullName(c.other).toLowerCase().includes(qq.toLowerCase()));
  return html`<div class="page">
    <div class="row" style="padding-top:14px">
      <div class="search grow"><${Icon} n="search" s=${19} c="#63666F" /><input id="msg-q" class="input" value=${qq} onInput=${e => setQ(e.target.value)} placeholder="Rechercher une conversation" /></div>
      <button class="icon-btn" style="width:50px;height:50px;background:var(--ink)" aria-label="Nouveau message" onClick=${() => openSheet("newMsg")}><${Icon} n="edit" c="#fff" /></button>
    </div>
    <div style="margin-top:6px">
      ${msgs.loading && !msgs.data && html`<${Loading} />`}
      ${list.map(c => html`<button key=${c.other.id} class="list-row" style="width:100%;border-left:0;border-right:0;border-top:0;background:none;text-align:left" onClick=${() => { if (isDesk()) { UI.dkChat = c.other.id; rerender(); } else push("chat", { id: c.other.id }); }}>
        <${Avatar} p=${c.other} size=${52} />
        <span class="grow" style="min-width:0"><span class="row" style="justify-content:space-between"><b>${fullName(c.other)}</b><span class="tiny muted">${ago(c.last.created_at)}</span></span>
          <span class="row" style="justify-content:space-between"><span class="small" style=${"white-space:nowrap;overflow:hidden;text-overflow:ellipsis;" + (c.unread ? "font-weight:700;color:var(--ink)" : "color:var(--muted)")}>${c.last.sender === uid() ? "Vous : " : ""}${c.last.text}</span>${c.unread ? html`<span class="badge" style="position:static;flex:none">${c.unread}</span>` : ""}</span></span>
      </button>`)}
      ${!msgs.loading && !list.length && html`<${Empty} icon="chat" title="Aucune conversation" text="Écrivez à n'importe quel membre de Force Chrétienne."><button class="btn btn-ink btn-sm" onClick=${() => openSheet("newMsg")}>Nouveau message</button><//>`}
    </div>
  </div>`;
}
function Chat({ id, inline }) {
  const other = useData("profile:" + id, () => q(sb.from("profiles").select(PROFILE_COLS).eq("id", id).maybeSingle()));
  const msgs = useData("thread:" + id, () => q(sb.from("messages").select("*").or("and(sender.eq." + uid() + ",recipient.eq." + id + "),and(sender.eq." + id + ",recipient.eq." + uid() + ")").order("created_at").limit(500)));
  const [t, setT] = useState(""); const [busy, setBusy] = useState(false);
  const end = useRef(null);
  useEffect(() => { try { end.current && end.current.scrollIntoView({ block: "end" }); } catch (e) {} }, [msgs.data && msgs.data.length]);
  useEffect(() => {
    if ((msgs.data || []).some(x => x.recipient === uid() && !x.read_at))
      sb.from("messages").update({ read_at: new Date().toISOString() }).eq("recipient", uid()).eq("sender", id).is("read_at", null).then(() => { delete CACHE.unread; delete CACHE.inbox; });
  }, [msgs.data]);
  const m = other.data;
  const send = async e => {
    e.preventDefault(); if (!t.trim() || busy) return;
    setBusy(true);
    try { await q(sb.from("messages").insert({ sender: uid(), recipient: id, text: t.trim() })); setT(""); refresh(); } catch (x) { fail(x); }
    setBusy(false);
  };
  return html`<div class=${inline ? "dk-chat" : "overlay"}>
    <div class="ov-head">${!inline && html`<button class="icon-btn" onClick=${back} aria-label="Retour"><${Icon} n="back" /></button>`}
      <button class="row grow" style="border:0;background:none;padding:0;text-align:left;min-width:0" onClick=${() => push("profile", { id })}><${Avatar} p=${m} size=${40} /><span style="min-width:0"><b style="display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${m ? fullName(m) : "…"}</b><span class="tiny muted">${jobLine(m)}</span></span></button></div>
    <div class="thread">
      <span class="pill pill-grey" style="align-self:center">Conversation entre membres vérifiés</span>
      ${(msgs.data || []).map(x => html`<div key=${x.id} class=${"msg " + (x.sender === uid() ? "out" : "in")}>${x.text}<span class="t">${hhmm(x.created_at)}</span></div>`)}
      ${msgs.data && !msgs.data.length && html`<p class="center small muted" style="margin-top:20px">Dites bonjour à ${m ? m.prenoms.split(" ")[0] : "ce membre"} !</p>`}
      <span ref=${end}></span>
    </div>
    <form class="chat-bar" onSubmit=${send}><input id="chat-input" class="input" value=${t} onInput=${e => setT(e.target.value)} placeholder="Votre message…" autocomplete="off" /><button class="send" aria-label="Envoyer" disabled=${busy}><${Icon} n="send" s=${19} c="#23262D" /></button></form>
  </div>`;
}
function NewMsgSheet() {
  const [qq, setQ] = useState("");
  const mem = useData("members", fetchMembers);
  const list = (mem.data || []).filter(m => !qq || fullName(m).toLowerCase().includes(qq.toLowerCase())).slice(0, 60);
  return html`<${Sheet}><h2 style="font-size:19px;margin-bottom:12px">Nouveau message</h2>
    <div class="search"><${Icon} n="search" s=${19} c="#63666F" /><input id="nm-q" class="input" value=${qq} onInput=${e => setQ(e.target.value)} placeholder="Chercher un membre" /></div>
    <div style="margin-top:6px">${list.map(m => html`<button key=${m.id} class="list-row" style="width:100%;border-left:0;border-right:0;border-top:0;background:none;text-align:left" onClick=${() => { UI.sheet = null; openChat(m.id); }}><${Avatar} p=${m} size=${42} /><span class="grow"><b>${fullName(m)}</b><br /><span class="small muted">${jobLine(m)}</span></span></button>`)}
    ${!mem.loading && !list.length && html`<p class="small muted center" style="padding:20px">Aucun membre trouvé.</p>`}</div>
  <//>`;
}

/* ---------- Notifications ---------- */
function Notifs() {
  const n = useData("notifs", () => q(sb.from("notifications").select("*").eq("user_id", uid()).order("created_at", { ascending: false }).limit(80)));
  useEffect(() => () => { sb.from("notifications").update({ read: true }).eq("user_id", uid()).eq("read", false).then(() => { delete CACHE.unread; refresh(); }); }, []);
  const ic = { admin: "shield", person: "users", joyau: "store", comment: "comment", job: "brief", like: "like", event: "calendar" };
  const open = x => { const l = x.link || ""; if (l.startsWith("profile:")) push("profile", { id: l.slice(8) }); else if (l.startsWith("event:")) push("event", { id: l.slice(6) }); else if (l === "events") { UI.opp = "events"; go("opps"); } else if (l === "network") go("network"); else if (l === "opps") { UI.opp = "jobs"; go("opps"); } else if (l === "home") go("home"); else if (l === "admin" && isAdmin()) { UI.stack = []; push("admin"); } else if (l === "shop") { UI.stack = []; push("shop"); } };
  return html`<div class="overlay">
    <${OvHead} title="Notifications" right=${html`<button class="link" onClick=${async () => { await sb.from("notifications").update({ read: true }).eq("user_id", uid()); delete CACHE.unread; refresh(); }}>Tout lu</button>`} />
    <div class="ov-body" style="padding-top:4px">
      ${n.loading && !n.data && html`<${Loading} />`}
      ${(n.data || []).map(x => html`<button key=${x.id} class="list-row" style=${"width:100%;border-left:0;border-right:0;border-top:0;text-align:left;" + (x.read ? "background:none" : "background:#FFFBF0;margin:0 -16px;padding-left:16px;padding-right:16px;width:calc(100% + 32px)")} onClick=${() => open(x)}>
        <span class="icon-btn" style=${"flex:none;" + (x.kind === "admin" ? "background:var(--gold-soft)" : "")}><${Icon} n=${ic[x.kind] || "bell"} s=${20} c="#8E6A1C" /></span>
        <span class="grow"><span style="font-size:14.5px;line-height:1.45">${x.text}</span><br /><span class="tiny muted">${ago(x.created_at)}</span></span>
        ${!x.read && html`<span style="width:9px;height:9px;border-radius:9px;background:#C9A24A;flex:none" aria-label="Non lue"></span>`}
      </button>`)}
      ${!n.loading && !(n.data || []).length && html`<${Empty} icon="bell" title="Aucune notification" text="Vous serez prévenu ici des invitations, commentaires et validations." />`}
    </div>
  </div>`;
}

/* ===== Opportunités : emplois, candidatures, services, affaires ===== */
const CO_COLORS = ["#23262D", "#8E6A1C", "#3A3D45", "#5B4612", "#63666F"];
function coColor(s) { let n = 0; for (const c of String(s)) n += c.charCodeAt(0); return CO_COLORS[n % CO_COLORS.length]; }
const fetchMyApps = () => q(sb.from("applications").select("job_id").eq("applicant", uid()));

function JobCard({ j }) {
  const apps = useData("my-apps", fetchMyApps);
  const applied = (apps.data || []).some(a => a.job_id === j.id);
  return html`<button class="card job" style="width:100%;text-align:left" onClick=${() => openSheet("job", { j })}>
    <span class="row" style="align-items:flex-start"><span class="logo-sq" style=${"background:" + coColor(j.company)}>${initials(j.company)}</span>
      <span class="grow"><b style="font-size:15.5px;line-height:1.3">${j.title}</b><br /><span class="small muted">${j.company} · ${j.place}</span></span></span>
    <span class="row" style="gap:6px;flex-wrap:wrap"><span class="pill pill-gold">${j.contract}</span><span class="pill pill-grey">${j.salary}</span>
      ${(j.details || {}).temps && html`<span class="pill pill-grey">${j.details.temps}</span>`}
      ${j.status === "pending" ? html`<span class="pill pill-warn">En attente de validation</span>` : jobClosed(j) ? html`<span class="pill pill-grey">Candidatures closes</span>` : j.status === "refused" ? html`<span class="pill pill-grey">Non validée</span>` : applied ? html`<span class="pill pill-ok"><${Icon} n="check" s=${13} w=${3} />Candidature envoyée</span>` : html`<span class="tiny muted" style="margin-left:auto">${ago(j.created_at)}</span>`}</span>
  </button>`;
}

function OppsTab() {
  const [seg, setSeg] = useState(UI.opp || "jobs");
  const set = v => { UI.opp = v; setSeg(v); };
  return html`<div class="page">
    <div style="padding-top:14px"><div class="seg"><button class=${seg === "jobs" ? "on" : ""} onClick=${() => set("jobs")}>Emplois</button><button class=${seg === "services" ? "on" : ""} onClick=${() => set("services")}>Services</button><button class=${seg === "deals" ? "on" : ""} onClick=${() => set("deals")}>Affaires</button><button class=${seg === "events" ? "on" : ""} onClick=${() => set("events")}>Événements</button></div></div>
    ${seg === "jobs" ? html`<${Jobs} />` : seg === "services" ? html`<${Services} />` : seg === "events" ? html`<${Events} />` : html`<${Deals} />`}
  </div>`;
}

const fetchSeekers = () => q(sb.from("seekers").select("*, a:profiles!seekers_author_fkey(" + PROFILE_COLS + ")").order("created_at", { ascending: false }).limit(200));
function Jobs() {
  const [seg, setSeg0] = useState(UI.jobSeg || "annonces");
  const setSeg = v => { UI.jobSeg = v; setSeg0(v); };
  useEffect(() => { if (UI.jobSeg && UI.jobSeg !== seg) setSeg0(UI.jobSeg); });
  const [kind, setKind] = useState("tout"); const [c, setC] = useState("Tous");
  const jobs = useData("jobs", () => q(sb.from("jobs").select("*").or("status.eq.online,author.eq." + uid()).order("created_at", { ascending: false }).limit(200)));
  const seek = useData("seekers", fetchSeekers);
  const allJ = jobs.data || [], allS = seek.data || [];
  const offres = allJ.filter(j => j.status === "online" && (c === "Tous" || j.contract === c)).map(j => ({ t: "job", at: j.created_at, j }));
  const cands = allS.filter(x => c === "Tous" || ((x.details || {}).contrats || []).includes(c)).map(x => ({ t: "seek", at: x.created_at, x }));
  const list = (kind === "offres" ? offres : kind === "candidats" ? cands : offres.concat(cands)).sort((a, b) => (b.at || "").localeCompare(a.at || ""));
  const loading = (jobs.loading && !jobs.data) || (seek.loading && !seek.data);
  return html`<div>
    <div class="seg" style="margin-top:14px">${[["annonces", "Annonces"], ["recruteurs", "Recruteurs"], ["candidats", "Candidats"]].map(([k, l]) => html`<button key=${k} class=${seg === k ? "on" : ""} onClick=${() => setSeg(k)}>${l}</button>`)}</div>
    ${seg === "annonces" ? html`<div key="annonces">
      <div style="margin:16px 0 8px"><h2 style="font-size:20px">Annonces emploi</h2><span class="tiny muted">Offres des recruteurs et candidats disponibles</span></div>
      <div class="chips">${[["tout", "Tout"], ["offres", "Offres d'emploi"], ["candidats", "Candidats disponibles"]].map(([k, l]) => html`<button key=${k} class=${"chip" + (k === kind ? " on" : "")} onClick=${() => setKind(k)}>${l}</button>`)}</div>
      <div class="chips" style="margin-top:4px">${["Tous", "CDI", "CDD", "Stage", "Freelance", "Intérim"].map(x => html`<button key=${x} class=${"chip" + (x === c ? " on" : "")} style="font-size:13px" onClick=${() => setC(x)}>${x}</button>`)}</div>
      ${loading && html`<${Loading} />`}
      <div class="col" style="margin-top:8px">${list.map(e => e.t === "job" ? html`<${JobCard} key=${"j" + e.j.id} j=${e.j} />` : html`<${SeekerCard} key=${"s" + e.x.id} x=${e.x} />`)}</div>
      ${!loading && !list.length && html`<${Empty} icon="brief" title="Aucune annonce pour l'instant" text="Recruteur ? Publiez une offre. Vous cherchez un emploi ? Publiez votre candidature." />`}</div>`
    : seg === "recruteurs" ? html`<div key="recruteurs">
      <div class="card col" style="gap:4px;margin-top:16px;background:var(--gold-soft);border:0"><b>Vous recrutez ?</b><span class="small" style="color:#5B4612;line-height:1.5">Publiez votre offre : elle apparaît tout de suite dans les annonces, et vous recevez les candidatures ici.</span></div>
      ${allJ.filter(j => j.author === uid()).length > 0 && html`<p class="kind-tag" style="margin:16px 0 8px">Mes offres</p><div class="col">${allJ.filter(j => j.author === uid()).map(j => html`<${JobCard} key=${j.id} j=${j} />`)}</div>`}
      <p class="kind-tag" style="margin:18px 0 10px">Publier une offre d'emploi</p>
      <${JobForm} inline /></div>`
    : html`<div key="candidats">
      <div class="card col" style="gap:4px;margin-top:16px;background:var(--gold-soft);border:0"><b>Vous cherchez un emploi ?</b><span class="small" style="color:#5B4612;line-height:1.5">Publiez votre candidature : les recruteurs du réseau la voient dans les annonces et peuvent vous écrire. Pour répondre à une offre précise, ouvrez-la dans « Annonces » et touchez « Postuler ».</span></div>
      ${allS.filter(x => x.author === uid()).length > 0 && html`<p class="kind-tag" style="margin:16px 0 8px">Mes annonces de candidature</p><div class="col">${allS.filter(x => x.author === uid()).map(x => html`<${SeekerCard} key=${x.id} x=${x} />`)}</div>`}
      <p class="kind-tag" style="margin:18px 0 10px">Publier ma candidature</p>
      <${SeekerForm} inline /></div>`}
  </div>`;
}
/* ===== Annonces des candidats ===== */
function SeekerCard({ x }) {
  const d = x.details || {};
  return html`<button class="card job" style="width:100%;text-align:left" onClick=${() => openSheet("seekView", { x })}>
    <span class="row" style="align-items:flex-start"><${Avatar} p=${x.a} size=${46} /><span class="grow" style="min-width:0"><span class="tiny bold" style="color:var(--gold-ink)">CANDIDAT DISPONIBLE</span><br /><b style="font-size:15.5px;line-height:1.3">${x.title}</b><br /><span class="small muted">${fullName(x.a)}${d.commune ? " · " + d.commune : ""}</span></span></span>
    <span class="row" style="gap:6px;flex-wrap:wrap">${d.domaine && html`<span class="pill pill-gold">${d.domaine}</span>`}${d.exp && html`<span class="pill pill-grey">${d.exp}</span>`}${d.diplome && html`<span class="pill pill-grey">${d.diplome}</span>`}${(d.contrats || []).length > 0 && html`<span class="pill pill-grey">${d.contrats.join(", ")}</span>`}<span class="tiny muted" style="margin-left:auto">${ago(x.created_at)}</span></span>
  </button>`;
}
function SeekerSheet({ x }) {
  const d = x.details || {}, mine = x.author === uid(), cv = x.cv_path;
  const rows = [["Domaine", d.domaine], ["Expérience", d.exp], ["Diplôme", [d.diplome, d.intitule].filter(Boolean).join(" · ")], ["Compétences", d.competences], ["Langues", (d.langues || []).join(", ")], ["Contrat souhaité", (d.contrats || []).join(", ")], ["Disponibilité", d.dispo], ["Commune", d.commune], ["Permis", d.permis]].filter(r => r[1]);
  return html`<${Sheet}><div class="col" style="gap:12px">
    <span class="row"><${Avatar} p=${x.a} size=${50} /><span class="grow"><b>${fullName(x.a)}</b><${Verified} s=${14} /><br /><span class="tiny muted">${jobLine(x.a)}</span></span></span>
    <span class="tiny bold" style="color:var(--gold-ink)">CANDIDAT DISPONIBLE · ${ago(x.created_at)}</span>
    <h2 style="font-size:20px;line-height:1.25;margin-top:-6px">${x.title}</h2>
    ${rows.length > 0 && html`<div class="specs" style="margin:0;border-color:var(--line)"><dl>${rows.map(([l, v]) => html`<div key=${l}><dt>${l}</dt><dd>${v}</dd></div>`)}</dl></div>`}
    ${d.message && html`<p style="line-height:1.6;white-space:pre-wrap">${d.message}</p>`}
    ${cv && html`<button class="btn btn-line btn-block" onClick=${() => openCvFile(cv)}><${Icon} n="file" s=${17} />Voir le CV</button>`}
    ${!mine ? html`<span class="row" style="gap:8px"><button class="btn btn-ink grow" onClick=${() => { UI.sheet = null; openChat(x.author); }}><${Icon} n="chat" s=${17} />Contacter</button><button class="btn btn-ghost grow" onClick=${() => { UI.sheet = null; push("profile", { id: x.author }); }}>Voir le profil</button></span>
        ${isAdmin() && html`<button class="link" style="align-self:center;color:#B91C1C;font-size:13.5px" onClick=${() => openSheet("confirm", { title: "Retirer cette annonce ?", text: "L'annonce de " + fullName(x.a) + " ne sera plus visible.", ok: "Retirer", fn: async () => { await q(sb.from("seekers").delete().eq("id", x.id)); toast("Annonce retirée."); } })}>Retirer (administrateur)</button>`}`
      : html`<span class="row" style="gap:8px"><button class="btn btn-line grow" onClick=${() => { UI.sheet = null; push("seekerForm", { edit: x }); }}><${Icon} n="edit" s=${16} />Modifier</button><button class="btn btn-danger grow" onClick=${() => openSheet("confirm", { title: "Retirer votre annonce ?", text: "Elle ne sera plus visible par les recruteurs.", ok: "Retirer", fn: async () => { await q(sb.from("seekers").delete().eq("id", x.id)); toast("Annonce retirée."); } })}>Retirer</button></span>`}
  </div><//>`;
}
function SeekerForm({ edit, inline }) {
  const me = S.me || {}, e0 = edit || {}, d0 = e0.details || {};
  const [title, setTitle] = useState(e0.title || "");
  const [d, setD] = useState(Object.assign({ domaine: me.secteur || "", commune: me.ville || "", exp: "", diplome: "", intitule: "", competences: "", langues: ["Français"], contrats: [], dispo: "", permis: "", message: "" }, d0));
  const [cv, setCv] = useState(null);
  const [err, setErr] = useState(""); const [busy, setBusy] = useState(false);
  const set = k => e => setD(Object.assign({}, d, { [k]: e.target.value }));
  const pick = (k, v) => setD(Object.assign({}, d, { [k]: d[k] === v ? "" : v }));
  const tog = (k, v) => setD(Object.assign({}, d, { [k]: (d[k] || []).includes(v) ? d[k].filter(x => x !== v) : (d[k] || []).concat([v]) }));
  const chips = (k, opts, multi) => html`<div class="row" style="gap:8px;flex-wrap:wrap">${opts.map(o => html`<button type="button" key=${o} id=${"sk-" + k + "-" + o.replace(/\W+/g, "")} class=${"chip" + ((multi ? (d[k] || []).includes(o) : d[k] === o) ? " on" : "")} style="margin:0" onClick=${() => multi ? tog(k, o) : pick(k, o)}>${o}</button>`)}</div>`;
  const submit = async () => {
    if (!title.trim() || !d.domaine.trim() || !d.exp || !d.diplome || !d.dispo) { setErr("Indiquez le poste recherché, votre domaine, votre expérience, votre diplôme et votre disponibilité."); return; }
    if (!cv && !e0.cv_path) { setErr("Joignez votre CV (Word, PDF ou photo)."); return; }
    setBusy(true);
    try {
      const cv_path = cv ? await uploadDoc("cvs", cv, "cv-annonce") : e0.cv_path || "";
      const details = {}; Object.keys(d).forEach(k => { const v = d[k]; if (Array.isArray(v) ? v.length : String(v || "").trim()) details[k] = Array.isArray(v) ? v : String(v).trim(); });
      const row = { title: title.trim(), details, cv_path };
      if (edit) await q(sb.from("seekers").update(row).eq("id", edit.id)); else await q(sb.from("seekers").insert(Object.assign({ author: uid() }, row)));
      UI.stack = []; UI.opp = "jobs"; UI.jobSeg = "annonces"; UI.tab = "opps"; refresh(); toast(edit ? "Annonce modifiée." : "Votre candidature est publiée dans les annonces.");
    } catch (e) { fail(e); }
    setBusy(false);
  };
  const body = html`<div class="col" style="gap:14px">
    <div class="row card"><${Avatar} p=${me} size=${42} /><span class="grow"><b>${fullName(me)}</b><br /><span class="small muted">Votre profil est joint à l'annonce</span></span></div>
    <${Field} label="Poste recherché" req><input id="sk-title" class="input" value=${title} onInput=${e => setTitle(e.target.value)} placeholder="Ex. Comptable, Chauffeur, Assistante de direction" /><//>
    <${Field} label="Domaine d'activité" req><${SecteurInput} id="sk-domaine" value=${d.domaine} onInput=${set("domaine")} /><//>
    <${Field} label="Années d'expérience" req>${chips("exp", AF_EXP)}<//>
    <${Field} label="Plus haut diplôme" req>${chips("diplome", OF.niveau.o)}<//>
    <${Field} label="Intitulé du diplôme"><input id="sk-intitule" class="input" value=${d.intitule} onInput=${set("intitule")} placeholder="Ex. BTS Finance-Comptabilité" /><//>
    <${Field} label="Compétences principales"><input id="sk-comp" class="input" value=${d.competences} onInput=${set("competences")} placeholder="Ex. Excel, Sage, fiscalité" /><//>
    <${Field} label="Langues parlées">${chips("langues", AF_LANG, true)}<//>
    <${Field} label="Type de contrat souhaité">${chips("contrats", ["CDI", "CDD", "Stage", "Freelance", "Intérim"], true)}<//>
    <${Field} label="Disponibilité" req>${chips("dispo", ["Immédiate", "Sous 1 mois", "Sous 3 mois"])}<//>
    <div class="pf-grid"><${Field} label="Commune"><input id="sk-commune" class="input" value=${d.commune} onInput=${set("commune")} placeholder="Ex. Yopougon" /><//><${Field} label="Permis de conduire">${chips("permis", ["Oui", "Non"])}<//></div>
    <${Field} label="Présentation" hint="Quelques lignes : ce que vous savez faire et ce que vous cherchez."><textarea id="sk-msg" class="input" value=${d.message} onInput=${set("message")}></textarea><//>
    <${Field} label="CV" req hint=${e0.cv_path && !cv ? "Un CV est déjà joint à cette annonce : ajoutez-en un autre pour le remplacer." : ""}>${e0.cv_path && !cv ? html`<div class="row card" style="gap:10px;margin-bottom:8px"><${Icon} n="file" s=${20} c="#8E6A1C" /><span class="grow small"><b>CV actuel</b></span><button type="button" class="link" style="font-size:13px" onClick=${() => openCvFile(e0.cv_path)}>Voir</button></div>` : ""}<${DocUpload} id="sk-cv" label=${e0.cv_path ? "Remplacer le CV" : "Joindre mon CV"} file=${cv} onFile=${setCv} /><//>
    ${err && html`<span class="err-msg">${err}</span>`}
    <${Busy} on=${busy} onClick=${submit}>${edit ? "Enregistrer les modifications" : "Publier ma candidature"}<//>
  </div>`;
  return inline ? body : html`<div class="overlay"><${OvHead} title=${edit ? "Modifier mon annonce" : "Publier ma candidature"} /><div class="ov-body">${body}</div></div>`;
}

function JobSheet({ j }) {
  const apps = useData("my-apps", fetchMyApps);
  const received = useData("apps-of:" + j.id, () => j.author === uid() ? q(sb.from("applications").select("*, a:profiles!applications_applicant_fkey(" + PROFILE_COLS + ")").eq("job_id", j.id).order("created_at", { ascending: false })) : Promise.resolve([]));
  const poster = useData("profile:" + j.author, () => q(sb.from("profiles").select(PROFILE_COLS).eq("id", j.author).maybeSingle()));
  const [apply, setApply] = useState(false);
  const [msg, setMsg] = useState(""); const [cv, setCv] = useState(null); const [cvPrev, setCvPrev] = useState("");
  const [busy, setBusy] = useState(false);
  const applied = (apps.data || []).some(a => a.job_id === j.id);
  const send = async () => {
    setBusy(true);
    try {
      const cv_path = cv ? await uploadFile("cvs", cv, "cv") : "";
      await q(sb.from("applications").insert({ job_id: j.id, applicant: uid(), message: msg.trim(), cv_path }));
      UI.sheet = null; refresh(); toast("Candidature envoyée à " + j.company + ".");
    } catch (e) { fail(e); }
    setBusy(false);
  };
  const openCv = async path => { try { window.open(await signedUrl("cvs", path), "_blank", "noopener"); } catch (e) { fail(e); } };
  return html`<${Sheet}>
    ${!apply ? html`<div class="col" style="gap:12px">
      <span class="row"><span class="logo-sq" style=${"width:54px;height:54px;background:" + coColor(j.company)}>${initials(j.company)}</span><span class="grow"><h2 style="font-size:19px;line-height:1.25">${j.title}</h2><span class="small muted">${j.company}</span></span></span>
      <div class="row" style="gap:6px;flex-wrap:wrap"><span class="pill pill-gold">${j.contract}</span><span class="pill pill-grey"><${Icon} n="pin" s=${13} />${j.place}</span><span class="pill pill-grey">${j.salary}</span></div>
      ${(j.details || {}).limite && html`<div class="demo-note" style=${jobClosed(j) ? "" : "background:var(--gold-soft);color:#5B4612"}>${jobClosed(j) ? "Candidatures closes depuis le " : "Date limite de candidature : "}<b>${ofVal("limite", j.details.limite)}</b></div>`}
      <b class="small">Missions</b>
      <p style="line-height:1.6;white-space:pre-wrap;margin-top:-6px">${j.description}</p>
      ${(j.details || {}).profil && html`<b class="small">Profil recherché</b><p style="line-height:1.6;white-space:pre-wrap;margin-top:-6px">${j.details.profil}</p>`}
      <${Rows} rows=${ofRows(["secteur", "temps", "niveau", "exp", "postes"], j.details || {})} />
      ${poster.data && j.author !== uid() && html`<div class="row small muted"><${Avatar} p=${poster.data} size=${30} />Publiée par ${fullName(poster.data)} · ${ago(j.created_at)}</div>`}
      ${j.author === uid() ? html`
        <div class="demo-note">${j.status === "refused" ? "Cette offre a été retirée par l'administrateur." : "Votre offre est en ligne."}</div>
        <b style="margin-top:4px">Candidatures reçues (${(received.data || []).length})</b>
        ${(received.data || []).map(a => html`<${AppCard} key=${a.id} a=${a} j=${j} />`)}
        <button class="btn btn-line btn-block" onClick=${() => { UI.sheet = null; push("jobForm", { edit: j }); }}><${Icon} n="edit" s=${17} />Modifier l'offre</button>
        <button class="btn btn-danger btn-block" onClick=${() => openSheet("confirm", { title: "Supprimer cette offre ?", text: "L'offre et ses candidatures seront supprimées.", ok: "Supprimer", fn: async () => { await q(sb.from("jobs").delete().eq("id", j.id)); toast("Offre supprimée."); } })}>Supprimer l'offre</button>`
        : jobClosed(j) ? html`<button class="btn btn-ghost btn-block" disabled>Candidatures closes</button>`
        : (j.details || {}).postuler === "email" && j.details.contact ? html`<a class="btn btn-gold btn-block" href=${"mailto:" + j.details.contact.trim() + "?subject=" + encodeURIComponent("Candidature : " + j.title) + "&body=" + encodeURIComponent("Bonjour,\n\nJe vous adresse ma candidature au poste de « " + j.title + " » vu sur Force Chrétienne.\n\n" + fullName(S.me))}><${Icon} n="mail" s=${18} />Postuler par e-mail</a><span class="tiny muted center">${j.details.contact}</span>`
        : (j.details || {}).postuler === "tel" && j.details.contact ? html`<span class="row" style="gap:8px"><a class="btn btn-gold grow" href=${"tel:+" + waNumber(j.details.contact)}><${Icon} n="phone" s=${18} />Appeler</a><a class="btn btn-line grow" href=${"https://wa.me/" + waNumber(j.details.contact) + "?text=" + encodeURIComponent("Bonjour, je suis intéressé(e) par votre offre « " + j.title + " » vue sur Force Chrétienne.")} target="_blank" rel="noopener"><${Icon} n="wa" s=${18} />WhatsApp</a></span>`
        : applied ? html`<div class="col" style="gap:8px"><button class="btn btn-ghost btn-block" disabled><${Icon} n="check" s=${18} />Candidature déjà envoyée</button>
            <button class="link" style="align-self:center;color:#B91C1C;font-size:13.5px" onClick=${() => openSheet("confirm", { title: "Retirer votre candidature ?", text: "Votre candidature à « " + j.title + " » sera retirée. Vous pourrez postuler de nouveau tant que l'offre est en ligne.", ok: "Retirer ma candidature", fn: async () => { await q(sb.from("applications").delete().eq("job_id", j.id).eq("applicant", uid())); delete CACHE["my-apps"]; toast("Candidature retirée."); } })}>Retirer ma candidature</button></div>`
        : html`<button class="btn btn-gold btn-block" onClick=${() => { UI.sheet = null; push("applyForm", { j }); }}>Postuler</button>`}
    </div>` : ""}
  <//>`;
}

/* ===== Champs propres à chaque type d'opportunité ===== */
const OF = {
  /* Emplois */
  secteur: { l: "Secteur d'activité", ph: "Ex. Banque, BTP, Santé" },
  temps: { l: "Temps de travail", o: ["Temps plein", "Temps partiel"] },
  niveau: { l: "Niveau d'études", o: ["Sans diplôme", "BEPC", "BAC", "BAC+2", "BAC+3 (Licence)", "BAC+5 (Master)", "Doctorat"] },
  exp: { l: "Expérience demandée", o: ["Débutant accepté", "1 à 2 ans", "3 à 5 ans", "Plus de 5 ans"] },
  postes: { l: "Nombre de postes", ph: "Ex. 2", num: 1 },
  limite: { l: "Date limite de candidature", date: 1 },
  profil: { l: "Profil recherché", area: 1, ph: "Diplômes, compétences, qualités…" },
  /* Services */
  mode: { l: "Intervention", o: ["Sur place", "À distance", "Sur place et à distance"] },
  dispo: { l: "Disponibilité", ph: "Ex. Du lundi au samedi, 8 h - 18 h" },
  annees: { l: "Années d'expérience", ph: "Ex. 8", num: 1, u: " ans" },
  /* Affaires · Immobilier */
  transaction: { l: "Vente ou location", o: ["Vente", "Location"], req: 1 },
  bien: { l: "Type de bien", o: ["Maison / Villa", "Appartement", "Terrain", "Bureau / Magasin"], req: 1 },
  quartier: { l: "Quartier", ph: "Ex. Riviera 3" },
  superficie: { l: "Superficie (m²)", ph: "Ex. 500", num: 1, u: " m²" },
  pieces: { l: "Nombre de pièces", ph: "Ex. 4", num: 1 },
  chambres: { l: "Chambres", ph: "Ex. 3", num: 1 },
  papiers: { l: "Papiers", o: ["ACD", "Titre foncier", "Lettre d'attribution", "Attestation villageoise", "Autre"] },
  /* Affaires · Véhicule et matériel */
  marque: { l: "Marque", ph: "Ex. Toyota" }, modele: { l: "Modèle", ph: "Ex. Corolla" },
  annee: { l: "Année", ph: "Ex. 2018", num: 1 }, km: { l: "Kilométrage", ph: "Ex. 85000", num: 1, u: " km" },
  carburant: { l: "Carburant", o: ["Essence", "Diesel", "Hybride", "Électrique"] }, boite: { l: "Boîte de vitesses", o: ["Manuelle", "Automatique"] },
  etat: { l: "État", o: ["Neuf", "Comme neuf", "Occasion"] },
  mtype: { l: "Type de matériel", o: ["Informatique", "BTP", "Médical", "Bureau", "Agricole", "Industriel", "Autre"], req: 1 },
  qte: { l: "Quantité disponible", ph: "Ex. 10", num: 1 },
  /* Affaires · Partenariat */
  recherche: { l: "Vous recherchez", o: ["Associé", "Investisseur", "Distributeur", "Sous-traitant", "Franchisé", "Autre"], req: 1 },
  psecteur: { l: "Secteur", ph: "Ex. Agroalimentaire" },
  apport: { l: "Apport ou montant recherché", ph: "Ex. 20 000 000 F" },
  offre: { l: "Ce que vous offrez en retour", area: 1, ph: "Parts dans la société, rémunération, exclusivité…" }
};
const DEAL_CATS = ["Immobilier", "Véhicule", "Matériel", "Partenariat"];
const DEAL_F = { Immobilier: ["transaction", "bien", "quartier", "superficie", "pieces", "chambres", "papiers"], "Véhicule": ["marque", "modele", "annee", "km", "carburant", "boite", "etat"], "Matériel": ["mtype", "marque", "etat", "qte"], Partenariat: ["recherche", "psecteur", "apport", "offre"] };
const SERV_CATS = ["Comptabilité & Finance", "Juridique", "BTP & Architecture", "Informatique & Digital", "Santé", "Éducation & Formation", "Communication & Marketing", "Conseil & Gestion", "Transport & Logistique", "Événementiel", "Autre"];
const ofVal = (k, v) => { const d = OF[k] || {}; if (v === undefined || v === null || v === "") return ""; if (d.date) return String(v).split("-").reverse().join("/"); return d.num ? String(v).replace(/\B(?=(\d{3})+(?!\d))/g, " ") + (d.u || "") : String(v); };
const ofRows = (keys, d) => keys.filter(k => d[k] !== undefined && d[k] !== "" && OF[k]).map(k => [OF[k].l.replace(/ \(m²\)/, ""), ofVal(k, d[k])]);
const today = () => new Date().toISOString().slice(0, 10);
const jobClosed = j => !!((j.details || {}).limite && j.details.limite < today());
const numOnly = v => (String(v || "").match(/\d[\d\s.]*/) || [""])[0].replace(/[\s.]/g, "");
/* Un champ de formulaire, selon sa définition */
function OppField({ k, d, set, wide }) {
  const f = OF[k], v = d[k] || "";
  const ch = e => set(k, f.num ? numOnly(e.target.value) : e.target.value);
  return html`<div class=${"field" + (wide || f.area || f.o ? " pf-wide" : "")}><label>${f.l}${f.req ? html` <span style="color:#B91C1C">*</span>` : ""}</label>
    ${f.o ? html`<div class="row" style="gap:8px;flex-wrap:wrap">${f.o.map(o => html`<button type="button" key=${o} id=${"of-" + k + "-" + o.replace(/\W+/g, "")} class=${"chip" + (v === o ? " on" : "")} style="margin:0" onClick=${() => set(k, v === o ? "" : o)}>${o}</button>`)}</div>`
      : f.area ? html`<textarea id=${"of-" + k} class="input" style="min-height:80px" value=${v} onInput=${ch} placeholder=${f.ph || ""}></textarea>`
      : html`<input id=${"of-" + k} class="input" type=${f.date ? "date" : "text"} inputmode=${f.num ? "numeric" : "text"} value=${v} onInput=${ch} placeholder=${f.ph || ""} />`}
  </div>`;
}
/* Jusqu'à 5 photos */
function PhotoPicker({ id, pics, setPics, max = 5, hint }) {
  return html`<${Field} label=${"Photos (jusqu'à " + max + ")"} hint=${hint}>
    <div class="sv-thumbs">${pics.map((x, i) => html`<span key=${i} class="sv-thumb"><img src=${x.blob ? x.prev : x.url} alt=${"Photo " + (i + 1)} /><button type="button" aria-label="Retirer cette photo" onClick=${() => setPics(pics.filter((_, j) => j !== i))}><${Icon} n="close" s=${14} /></button></span>`)}
    ${pics.length < max && html`<${Upload} key=${"up" + pics.length} id=${id + "-" + pics.length} icon=${pics.length ? "plus" : "photo"} label="Ajouter une photo" sub=${pics.length + " / " + max} max=${1400} onFile=${(b, u) => setPics(pics.concat([{ blob: b, prev: u }]))} />`}</div><//>`;
}
async function savePics(bucket, pics, tag) { const out = []; for (const x of pics) out.push(x.blob ? publicUrl(bucket, await uploadFile(bucket, x.blob, tag)) : x.url); return out; }
function Gallery({ pics, fallback }) {
  const [i, setI] = useState(0);
  if (!pics.length) return fallback ? html`<div style="border-radius:16px;overflow:hidden;background:var(--soft);aspect-ratio:16/10"><img src=${fallback} alt="" style="width:100%;height:100%;object-fit:cover" /></div>` : null;
  return html`<div class="col" style="gap:8px"><div style="border-radius:16px;overflow:hidden;background:var(--soft);aspect-ratio:16/10"><img src=${pics[i] || pics[0]} alt="" style="width:100%;height:100%;object-fit:cover" /></div>
    ${pics.length > 1 && html`<div class="sv-gal" style="margin:0">${pics.map((u, k) => html`<button key=${k} class=${k === i ? "on" : ""} aria-label=${"Photo " + (k + 1)} onClick=${() => setI(k)}><img src=${u} alt="" /></button>`)}</div>`}</div>`;
}
function Rows({ rows }) { return rows.length ? html`<div class="specs" style="margin:0"><dl>${rows.map(([l, v]) => html`<div key=${l}><dt>${l}</dt><dd>${v}</dd></div>`)}</dl></div>` : null; }

/* ===== Offre d'emploi ===== */
function JobForm({ edit, inline }) {
  const e0 = edit || {}, d0 = e0.details || {};
  const [f, setF] = useState({ title: e0.title || "", company: e0.company || (S.me && S.me.entreprise) || "", place: e0.place || "", contract: e0.contract || "CDI", salary: e0.salary && e0.salary !== "Selon profil" ? e0.salary : "", description: e0.description || "" });
  const [d, setD] = useState(Object.assign({ postuler: "app" }, d0));
  const [err, setErr] = useState(""); const [busy, setBusy] = useState(false);
  const set = k => e => setF(Object.assign({}, f, { [k]: e.target.value }));
  const setd = (k, v) => setD(Object.assign({}, d, { [k]: v }));
  const submit = async () => {
    if (!f.title.trim() || !f.company.trim() || !f.place.trim() || !f.description.trim()) { setErr("Renseignez le poste, l'entreprise, le lieu et les missions."); return; }
    if (d.postuler === "email" && !/^\S+@\S+\.\S+$/.test((d.contact || "").trim())) { setErr("Indiquez l'adresse e-mail où envoyer les candidatures."); return; }
    if (d.postuler === "tel" && (d.contact || "").replace(/\D/g, "").length < 8) { setErr("Indiquez le numéro à appeler pour postuler."); return; }
    setBusy(true);
    try {
      const row = { title: f.title.trim(), company: f.company.trim(), place: f.place.trim(), contract: f.contract, salary: f.salary.trim() || "Selon profil", description: f.description.trim(), details: d };
      if (edit) await q(sb.from("jobs").update(row).eq("id", edit.id));
      else await q(sb.from("jobs").insert(Object.assign({ author: uid() }, row)));
      UI.stack = []; UI.opp = "jobs"; UI.jobSeg = "annonces"; UI.tab = "opps"; refresh();
      toast(edit ? "Offre modifiée." : "Offre publiée : elle est visible dans les annonces.");
    } catch (e) { fail(e); }
    setBusy(false);
  };
  const body = html`<div class="col" style="gap:14px">
      <b class="kind-tag">Le poste</b>
      <${Field} label="Intitulé du poste" req><input id="jf-title" class="input" value=${f.title} onInput=${set("title")} placeholder="Assistant(e) commercial(e)" /><//>
      <${Field} label="Type de contrat"><div class="chips" style="margin:0;padding:0;flex-wrap:wrap">${["CDI", "CDD", "Stage", "Freelance", "Intérim"].map(x => html`<button key=${x} class=${"chip" + (f.contract === x ? " on" : "")} onClick=${() => setF(Object.assign({}, f, { contract: x }))}>${x}</button>`)}</div><//>
      <${OppField} k="temps" d=${d} set=${setd} />
      <div class="pf-grid"><${Field} label="Salaire"><input id="jf-salary" class="input" value=${f.salary} onInput=${set("salary")} placeholder="Ex. 350 000 F ou Selon profil" /><//><${OppField} k="postes" d=${d} set=${setd} /></div>
      <${Field} label="Missions du poste" req><textarea id="jf-desc" class="input" value=${f.description} onInput=${set("description")} placeholder="Ce que la personne fera au quotidien…"></textarea><//>
      <b class="kind-tag" style="margin-top:6px">L'entreprise</b>
      <div class="pf-grid"><${Field} label="Entreprise" req><input id="jf-company" class="input" value=${f.company} onInput=${set("company")} /><//><${OppField} k="secteur" d=${d} set=${setd} /></div>
      <${Field} label="Lieu de travail" req><input id="jf-place" class="input" value=${f.place} onInput=${set("place")} placeholder="Abidjan, Cocody" /><//>
      <b class="kind-tag" style="margin-top:6px">Le profil</b>
      <${OppField} k="niveau" d=${d} set=${setd} />
      <${OppField} k="exp" d=${d} set=${setd} />
      <${OppField} k="profil" d=${d} set=${setd} />
      <b class="kind-tag" style="margin-top:6px">Candidatures</b>
      <${OppField} k="limite" d=${d} set=${setd} />
      <${Field} label="Comment postuler"><div class="chips" style="margin:0;padding:0;flex-wrap:wrap">${[["app", "Dans l'application"], ["email", "Par e-mail"], ["tel", "Par téléphone"]].map(([k, l]) => html`<button key=${k} class=${"chip" + (d.postuler === k ? " on" : "")} onClick=${() => setd("postuler", k)}>${l}</button>`)}</div><//>
      ${d.postuler === "email" && html`<${Field} label="E-mail de réception" req><input id="jf-contact" class="input" type="email" value=${d.contact || ""} onInput=${e => setd("contact", e.target.value)} placeholder="recrutement@entreprise.ci" /><//>`}
      ${d.postuler === "tel" && html`<${Field} label="Numéro à appeler" req><input id="jf-contact" class="input" inputmode="tel" value=${d.contact || ""} onInput=${e => setd("contact", e.target.value)} placeholder="07 00 00 00 00" /><//>`}
      ${d.postuler === "app" && html`<span class="tiny muted" style="margin-top:-6px">Les candidats envoient leur profil, un message et leur CV ; vous les retrouvez dans votre offre.</span>`}
      ${err && html`<span class="err-msg">${err}</span>`}
      <${Busy} on=${busy} onClick=${submit}>${edit ? "Enregistrer les modifications" : "Publier l'offre"}<//>
    </div>`;
  return inline ? body : html`<div class="overlay"><${OvHead} title=${edit ? "Modifier l'offre d'emploi" : "Publier une offre d'emploi"} /><div class="ov-body">${body}</div></div>`;
}

/* ===== Services entre membres ===== */
const SERV_SEL = "*, a:profiles!services_author_fkey(" + PROFILE_COLS + ")";
function servPics(x) { return (x.photos || []).filter(Boolean); }
function Services() {
  const [qq, setQ] = useState(""); const [c, setC] = useState("Tous");
  const s = useData("services", () => q(sb.from("services").select(SERV_SEL).order("created_at", { ascending: false }).limit(200)));
  const all = s.data || [];
  const cats = SERV_CATS.filter(x => all.some(y => y.cat === x));
  const list = all.filter(x => (c === "Tous" || x.cat === c) && (!qq || [x.title, x.cat, fullName(x.a), x.description, x.zone].join(" ").toLowerCase().includes(qq.toLowerCase())));
  return html`<div>
    <div class="row" style="justify-content:space-between;margin:18px 0 10px"><span><h2 style="font-size:20px">Services entre membres</h2><span class="tiny muted">Des compétences de confiance</span></span><button class="btn btn-gold btn-sm" onClick=${() => push("servForm")}><${Icon} n="plus" s=${17} w=${2.6} />Proposer</button></div>
    <div class="search"><${Icon} n="search" s=${19} c="#63666F" /><input id="serv-q" class="input" value=${qq} onInput=${e => setQ(e.target.value)} placeholder="Comptable, avocat, architecte…" /></div>
    ${cats.length > 1 && html`<div class="chips" style="margin-top:10px">${["Tous"].concat(cats).map(x => html`<button key=${x} class=${"chip" + (x === c ? " on" : "")} onClick=${() => setC(x)}>${x}</button>`)}</div>`}
    ${s.loading && !s.data && html`<${Loading} />`}
    <div class="col" style="margin-top:12px">
      ${list.map(x => { const d = x.details || {}, pics = servPics(x); return html`<button key=${x.id} class="card col" style="gap:10px;text-align:left;width:100%" onClick=${() => openSheet("servView", { x })}>
        <span class="row"><${Avatar} p=${x.a} size=${42} /><span class="grow" style="min-width:0"><b>${fullName(x.a)}</b><${Verified} s=${14} /><br /><span class="tiny muted">${jobLine(x.a)}</span></span><span class="pill pill-gold">${x.cat}</span></span>
        <b style="font-size:15.5px;line-height:1.35">${x.title}</b>
        ${pics.length > 0 && html`<span class="row" style="gap:6px">${pics.slice(0, 3).map(u => html`<span key=${u} style="flex:1;height:78px;border-radius:12px;overflow:hidden;background:var(--soft)"><img src=${u} alt="" style="width:100%;height:100%;object-fit:cover" loading="lazy" /></span>`)}</span>`}
        <span class="small muted" style="line-height:1.55;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden">${x.description}</span>
        <span class="row small" style="justify-content:space-between;gap:8px"><span class="row" style="gap:5px"><${Icon} n="pin" s=${15} c="#8E6A1C" />${[x.zone, d.mode].filter(Boolean).join(" · ")}</span><b>${x.price}</b></span>
      </button>`; })}
    </div>
    ${!s.loading && !list.length && html`<${Empty} icon="tool" title="Aucun service pour l'instant" text="Comptable, avocat, architecte, développeur… proposez vos compétences aux membres." />`}
  </div>`;
}
function ServSheet({ x }) {
  const d = x.details || {}, mine = x.author === uid();
  return html`<${Sheet}><div class="col" style="gap:12px">
    <span class="row"><${Avatar} p=${x.a} size=${44} /><span class="grow"><b>${fullName(x.a)}</b><${Verified} s=${14} /><br /><span class="tiny muted">${jobLine(x.a)}</span></span></span>
    <span class="pill pill-gold" style="align-self:flex-start">${x.cat}</span>
    <h2 style="font-size:20px;line-height:1.25">${x.title}</h2>
    <b style="font-family:var(--f-head);font-size:20px">${x.price}</b>
    <${Gallery} pics=${servPics(x)} />
    <p style="line-height:1.6;white-space:pre-wrap">${x.description}</p>
    <${Rows} rows=${[["Zone", x.zone]].concat(ofRows(["mode", "dispo", "annees"], d)).filter(r => r[1])} />
    ${!mine ? html`<button class="btn btn-ink btn-block" onClick=${() => { UI.sheet = null; openChat(x.author); }}><${Icon} n="chat" s=${17} />Contacter</button>`
      : html`<span class="row" style="gap:8px"><button class="btn btn-line grow" onClick=${() => { UI.sheet = null; push("servForm", { edit: x }); }}><${Icon} n="edit" s=${16} />Modifier</button><button class="btn btn-danger grow" onClick=${() => openSheet("confirm", { title: "Retirer ce service ?", text: "Il ne sera plus visible par les membres.", ok: "Retirer", fn: async () => { await q(sb.from("services").delete().eq("id", x.id)); } })}>Retirer</button></span>`}
  </div><//>`;
}
function ServForm({ edit }) {
  const e0 = edit || {}, d0 = e0.details || {};
  const pm0 = d0.pmode || (/devis/i.test(e0.price || "Sur devis") ? "devis" : /partir/i.test(e0.price || "") ? "des" : e0.price ? "fixe" : "devis");
  const [f, setF] = useState({ cat: e0.cat || "", title: e0.title || "", description: e0.description || "", zone: e0.zone || "", pnum: d0.pnum || numOnly(e0.price) });
  const [d, setD] = useState(Object.assign({}, d0, { pmode: pm0 }));
  const [pics, setPics] = useState(servPics(e0).map(u => ({ url: u })));
  const [err, setErr] = useState(""); const [busy, setBusy] = useState(false);
  const set = k => e => setF(Object.assign({}, f, { [k]: e.target.value }));
  const setd = (k, v) => setD(Object.assign({}, d, { [k]: v }));
  const submit = async () => {
    if (!f.title.trim() || !f.cat.trim() || !f.description.trim()) { setErr("Choisissez le domaine, puis renseignez le titre et la description."); return; }
    if (d.pmode !== "devis" && !(+f.pnum > 0)) { setErr("Indiquez votre tarif, ou choisissez « Sur devis »."); return; }
    setBusy(true);
    try {
      const photos = await savePics("deals", pics, "service");
      const price = d.pmode === "devis" ? "Sur devis" : (d.pmode === "des" ? "À partir de " : "") + fmt(+f.pnum);
      const row = { cat: f.cat.trim(), title: f.title.trim(), description: f.description.trim(), zone: f.zone.trim() || "À préciser", price, photos, details: Object.assign({}, d, { pnum: f.pnum }) };
      if (edit) await q(sb.from("services").update(row).eq("id", edit.id)); else await q(sb.from("services").insert(Object.assign({ author: uid() }, row)));
      UI.stack = []; UI.opp = "services"; UI.tab = "opps"; refresh(); toast(edit ? "Service modifié." : "Votre service est en ligne.");
    } catch (e) { fail(e); }
    setBusy(false);
  };
  return html`<div class="overlay"><${OvHead} title=${edit ? "Modifier mon service" : "Proposer un service"} />
    <div class="ov-body col" style="gap:14px">
      <${Field} label="Domaine" req><select id="sf-cat" class="input" value=${f.cat} onChange=${set("cat")}><option value="">Choisir…</option>${SERV_CATS.concat(f.cat && !SERV_CATS.includes(f.cat) ? [f.cat] : []).map(c => html`<option key=${c} value=${c}>${c}</option>`)}</select><//>
      <${Field} label="Titre du service" req><input id="sf-title" class="input" value=${f.title} onInput=${set("title")} placeholder="Ex. Tenue de comptabilité pour PME" /><//>
      <${Field} label="Description" req><textarea id="sf-desc" class="input" value=${f.description} onInput=${set("description")} placeholder="Ce que vous proposez, pour qui, comment vous travaillez…"></textarea><//>
      <${Field} label="Tarif" req><div class="seg">${[["des", "À partir de"], ["fixe", "Prix fixe"], ["devis", "Sur devis"]].map(([k, l]) => html`<button type="button" key=${k} class=${d.pmode === k ? "on" : ""} onClick=${() => setd("pmode", k)}>${l}</button>`)}</div>
        ${d.pmode !== "devis" && html`<input id="sf-price" class="input" style="margin-top:8px" inputmode="numeric" value=${f.pnum} onInput=${e => setF(Object.assign({}, f, { pnum: numOnly(e.target.value) }))} placeholder="Montant en FCFA, ex. 50000" />`}<//>
      <${OppField} k="mode" d=${d} set=${setd} />
      <div class="pf-grid"><${Field} label="Zone d'intervention"><input id="sf-zone" class="input" value=${f.zone} onInput=${set("zone")} placeholder="Abidjan et environs" /><//><${OppField} k="annees" d=${d} set=${setd} /></div>
      <${OppField} k="dispo" d=${d} set=${setd} wide />
      <${PhotoPicker} id="sf-photo" pics=${pics} setPics=${setPics} hint="Facultatif : vos réalisations, votre équipe, votre local." />
      ${err && html`<span class="err-msg">${err}</span>`}
      <${Busy} on=${busy} onClick=${submit}>${edit ? "Enregistrer les modifications" : "Publier mon service"}<//>
    </div></div>`;
}

/* ===== Affaires : immobilier, véhicules, matériel, partenariats ===== */
const DEAL_IMG = { Immobilier: "immo", "Véhicule": "voiture", "Matériel": "ordinateur", Partenariat: "outils" };
const dealPics = x => [x.photo_url].concat(x.photos || []).filter(Boolean);
function dealLine(x) {
  const d = x.details || {}, n = (v, s, p) => v ? v + " " + (+v > 1 ? p : s) : "";
  const parts = x.cat === "Immobilier" ? [d.bien, n(d.pieces, "pièce", "pièces"), d.superficie && ofVal("superficie", d.superficie)]
    : x.cat === "Véhicule" ? [d.annee, d.km && ofVal("km", d.km), d.carburant, d.boite]
    : x.cat === "Matériel" ? [d.mtype, d.etat, d.qte && "Qté " + d.qte]
    : [d.recherche && "Recherche : " + d.recherche.toLowerCase(), d.psecteur];
  return parts.filter(Boolean).join(" · ");
}
function dealTag(x) { const d = x.details || {}; return x.cat === "Immobilier" && d.transaction ? (d.transaction === "Location" ? "À louer" : "À vendre") : x.cat; }
function Deals() {
  const [c, setC] = useState("Tout"); const [t, setT] = useState("");
  const d = useData("deals", () => q(sb.from("deals").select("*, a:profiles!deals_author_fkey(" + PROFILE_COLS + ")").order("created_at", { ascending: false }).limit(200)));
  const sub = c === "Immobilier" ? ["Vente", "Location"] : c === "Partenariat" ? OF.recherche.o : c === "Véhicule" || c === "Matériel" ? OF.etat.o : [];
  const key = c === "Immobilier" ? "transaction" : c === "Partenariat" ? "recherche" : "etat";
  const list = (d.data || []).filter(x => (c === "Tout" || x.cat === c) && (!t || (x.details || {})[key] === t));
  return html`<div>
    <div class="row" style="justify-content:space-between;margin:18px 0 10px"><span><h2 style="font-size:20px">Affaires</h2><span class="tiny muted">Biens, véhicules, matériel, partenariats</span></span><button class="btn btn-gold btn-sm" onClick=${() => push("dealForm", { cat: c !== "Tout" ? c : "" })}><${Icon} n="plus" s=${17} w=${2.6} />Publier</button></div>
    <div class="chips">${["Tout"].concat(DEAL_CATS).map(x => html`<button key=${x} class=${"chip" + (x === c ? " on" : "")} onClick=${() => { setC(x); setT(""); }}>${x}</button>`)}</div>
    ${sub.length > 0 && html`<div class="chips" style="margin-top:6px">${sub.map(x => html`<button key=${x} class=${"chip" + (x === t ? " on" : "")} style="font-size:13px" onClick=${() => setT(t === x ? "" : x)}>${c === "Immobilier" ? (x === "Vente" ? "À vendre" : "À louer") : x}</button>`)}</div>`}
    ${d.loading && !d.data && html`<${Loading} />`}
    <div class="pgrid" style="margin-top:10px">
      ${list.map(x => { const pics = dealPics(x); return html`<button key=${x.id} class="card col" style="padding:8px;gap:7px;text-align:left" onClick=${() => openSheet("dealView", { x })}>
        <span class="deal-img" style=${pics.length ? "padding:0" : ""}>${pics.length ? html`<img src=${pics[0]} alt="" style="width:100%;height:100%;object-fit:cover" loading="lazy" />` : html`<img src=${IMG[DEAL_IMG[x.cat]] || IMG.immo} alt="" />`}</span>
        <span class="row" style="gap:6px;flex-wrap:wrap"><span class="pill pill-grey">${dealTag(x)}</span>${pics.length > 1 && html`<span class="tiny muted">${pics.length} photos</span>`}</span>
        <b style="font-size:13.5px;line-height:1.3;padding:0 2px">${x.title}</b>
        ${dealLine(x) && html`<span class="tiny" style="padding:0 2px;color:#5B4612;line-height:1.4">${dealLine(x)}</span>`}
        <span class="tiny muted" style="padding:0 2px">${x.place} · ${fullName(x.a)}</span>
        ${x.price && html`<b style="font-family:var(--f-head);padding:0 2px">${x.price}</b>`}
      </button>`; })}
    </div>
    ${!d.loading && !list.length && html`<${Empty} icon="brief" title="Aucune affaire dans cette catégorie" text="Terrain, véhicule, matériel ou partenariat : publiez la première annonce." />`}
  </div>`;
}
function DealSheet({ x }) {
  const d = x.details || {}, mine = x.author === uid();
  return html`<${Sheet}><div class="col" style="gap:12px">
    <${Gallery} pics=${dealPics(x)} fallback=${IMG[DEAL_IMG[x.cat]] || IMG.immo} />
    <span class="row" style="gap:6px"><span class="pill pill-gold">${x.cat}</span>${x.cat === "Immobilier" && d.transaction && html`<span class="pill pill-grey">${dealTag(x)}</span>`}</span>
    <h2 style="font-size:20px;line-height:1.25">${x.title}</h2>
    ${x.price && html`<b style="font-family:var(--f-head);font-size:21px">${x.price}</b>`}
    <span class="row small muted" style="gap:5px"><${Icon} n="pin" s=${15} c="#8E6A1C" />${[d.quartier, x.place].filter(Boolean).join(", ")}</span>
    <${Rows} rows=${ofRows((DEAL_F[x.cat] || []).filter(k => !["quartier", "offre"].includes(k)), d)} />
    ${d.desc && html`<p style="line-height:1.6;white-space:pre-wrap">${d.desc}</p>`}
    ${d.offre && html`<div class="card" style="background:var(--gold-soft);border:0"><b class="small">Ce qui est offert en retour</b><p class="small" style="line-height:1.55;margin-top:4px;white-space:pre-wrap">${d.offre}</p></div>`}
    <div class="row small muted"><${Avatar} p=${x.a} size=${30} />Publiée par ${fullName(x.a)} · ${ago(x.created_at)}</div>
    ${!mine ? html`<button class="btn btn-ink btn-block" onClick=${() => { UI.sheet = null; openChat(x.author); }}><${Icon} n="chat" s=${17} />Contacter</button>`
      : html`<span class="row" style="gap:8px"><button class="btn btn-line grow" onClick=${() => { UI.sheet = null; push("dealForm", { edit: x }); }}><${Icon} n="edit" s=${16} />Modifier</button><button class="btn btn-danger grow" onClick=${() => openSheet("confirm", { title: "Retirer cette annonce ?", text: "Elle ne sera plus visible.", ok: "Retirer", fn: async () => { await q(sb.from("deals").delete().eq("id", x.id)); } })}>Retirer</button></span>`}
  </div><//>`;
}
function DealForm({ edit, cat }) {
  const e0 = edit || {}, d0 = e0.details || {};
  const [c, setC] = useState(e0.cat || cat || "Immobilier");
  const [f, setF] = useState({ title: e0.title || "", place: e0.place || "", pnum: d0.pnum || numOnly(e0.price), desc: d0.desc || "" });
  const [d, setD] = useState(Object.assign({}, d0));
  const [pics, setPics] = useState(dealPics(e0).map(u => ({ url: u })));
  const [err, setErr] = useState(""); const [busy, setBusy] = useState(false);
  const set = k => e => setF(Object.assign({}, f, { [k]: e.target.value }));
  const setd = (k, v) => setD(Object.assign({}, d, { [k]: v }));
  const keys = DEAL_F[c], part = c === "Partenariat", loc = c === "Immobilier" && d.transaction === "Location";
  const submit = async () => {
    if (!f.title.trim() || !f.place.trim()) { setErr("Renseignez le titre et le lieu."); return; }
    const miss = keys.find(k => OF[k].req && !d[k]); if (miss) { setErr("Choisissez : " + OF[miss].l.toLowerCase() + "."); return; }
    if (part && !f.desc.trim()) { setErr("Présentez votre projet en quelques lignes."); return; }
    setBusy(true);
    try {
      const urls = await savePics("deals", pics, "affaire");
      const details = { desc: f.desc.trim(), pnum: f.pnum }; keys.forEach(k => { if (d[k] !== undefined && d[k] !== "") details[k] = d[k]; });
      const price = part ? (d.apport ? "Apport : " + d.apport : "") : +f.pnum > 0 ? fmt(+f.pnum) + (loc ? " / mois" : "") : "Prix à débattre";
      const row = { cat: c, title: f.title.trim(), price, place: f.place.trim(), photo_url: urls[0] || "", photos: urls.slice(1), details };
      if (edit) await q(sb.from("deals").update(row).eq("id", edit.id)); else await q(sb.from("deals").insert(Object.assign({ author: uid() }, row)));
      UI.stack = []; UI.opp = "deals"; UI.tab = "opps"; refresh(); toast(edit ? "Annonce modifiée." : "Votre annonce est en ligne.");
    } catch (e) { fail(e); }
    setBusy(false);
  };
  const ph = { Immobilier: "Ex. Villa 5 pièces avec jardin à Cocody", "Véhicule": "Ex. Toyota Corolla 2018 très propre", "Matériel": "Ex. Lot de 10 ordinateurs portables HP", Partenariat: "Ex. Recherche investisseur pour unité de transformation de manioc" }[c];
  return html`<div class="overlay"><${OvHead} title=${edit ? "Modifier l'annonce" : "Publier une affaire"} />
    <div class="ov-body col" style="gap:14px">
      <${Field} label="Catégorie"><div class="chips" style="margin:0;padding:0;flex-wrap:wrap">${DEAL_CATS.map(x => html`<button key=${x} class=${"chip" + (c === x ? " on" : "")} onClick=${() => setC(x)}>${x}</button>`)}</div><//>
      <${Field} label="Titre" req><input id="df-title" class="input" value=${f.title} onInput=${set("title")} placeholder=${ph} /><//>
      <div class="card col" style="gap:12px;background:var(--soft);border:0">
        <b>${part ? "Le partenariat" : c === "Immobilier" ? "Le bien" : c === "Véhicule" ? "Le véhicule" : "Le matériel"}</b>
        <div class="pf-grid">${keys.map(k => html`<${OppField} key=${c + k} k=${k} d=${d} set=${setd} />`)}</div>
      </div>
      ${!part && html`<${Field} label=${loc ? "Loyer par mois (FCFA)" : "Prix (FCFA)"} hint="Laissez vide pour « Prix à débattre »."><input id="df-price" class="input" inputmode="numeric" value=${f.pnum} onInput=${e => setF(Object.assign({}, f, { pnum: numOnly(e.target.value) }))} placeholder=${loc ? "Ex. 350000" : "Ex. 7500000"} /><//>`}
      <${Field} label=${c === "Immobilier" ? "Commune" : "Lieu"} req><input id="df-place" class="input" value=${f.place} onInput=${set("place")} placeholder="Ex. Bingerville" /><//>
      <${Field} label=${part ? "Présentation du projet" : "Description"} req=${part}><textarea id="df-desc" class="input" value=${f.desc} onInput=${set("desc")} placeholder=${part ? "Votre activité, où vous en êtes, ce que vous voulez réaliser…" : "Tous les détails utiles…"}></textarea><//>
      ${!part ? html`<${PhotoPicker} id="df-photo" pics=${pics} setPics=${setPics} hint="La première photo sert de photo principale." />` : html`<${PhotoPicker} id="df-photo" pics=${pics} setPics=${setPics} max=${3} hint="Facultatif : logo, produits, local." />`}
      ${err && html`<span class="err-msg">${err}</span>`}
      <${Busy} on=${busy} onClick=${submit}>${edit ? "Enregistrer les modifications" : "Publier l'annonce"}<//>
    </div></div>`;
}

/* ===== Candidature détaillée ===== */
const AF_SITU = ["En poste", "En recherche d'emploi", "Étudiant(e)", "Indépendant(e)"];
const AF_EXP = ["Moins d'1 an", "1 à 2 ans", "3 à 5 ans", "6 à 10 ans", "Plus de 10 ans"];
const AF_DISPO = ["Immédiate", "Sous 1 mois", "Sous 3 mois", "À une date précise"];
const AF_LANG = ["Français", "Anglais", "Espagnol", "Arabe", "Autre"];
/* Le candidat atteint-il le niveau et l'expérience demandés ? */
function appMatch(d, jd) {
  if (!jd || (!jd.niveau && !jd.exp)) return null;
  const nOk = !jd.niveau || OF.niveau.o.indexOf(d.diplome) >= OF.niveau.o.indexOf(jd.niveau);
  const need = { "Débutant accepté": 0, "1 à 2 ans": 1, "3 à 5 ans": 2, "Plus de 5 ans": 3 }[jd.exp] || 0;
  const eOk = !jd.exp || AF_EXP.indexOf(d.exp) >= need;
  return nOk && eOk;
}
function ApplyForm({ j }) {
  const me = S.me || {};
  const [d, setD] = useState({ tel: me.tel || me.whatsapp || "", mail: me.mail || "", commune: me.ville || "", situation: "", poste: [me.profession, me.entreprise].filter(Boolean).join(" · "), exp: "", diplome: "", intitule: "", ecole: "", competences: "", langues: ["Français"], permis: "", dispo: "", dispo_date: "", pretentions: "" });
  const [msg, setMsg] = useState("");
  const [cv, setCv] = useState(null);
  const [lt, setLt] = useState(null);
  const [ph, setPh] = useState(null); const [phPrev, setPhPrev] = useState("");
  const [err, setErr] = useState(""); const [busy, setBusy] = useState(false);
  const set = k => e => setD(Object.assign({}, d, { [k]: e.target.value }));
  const pick = (k, v) => setD(Object.assign({}, d, { [k]: d[k] === v ? "" : v }));
  const togL = v => setD(Object.assign({}, d, { langues: d.langues.includes(v) ? d.langues.filter(x => x !== v) : d.langues.concat([v]) }));
  const chips = (k, opts) => html`<div class="row" style="gap:8px;flex-wrap:wrap">${opts.map(o => html`<button type="button" key=${o} id=${"af-" + k + "-" + o.replace(/\W+/g, "")} class=${"chip" + (d[k] === o ? " on" : "")} style="margin:0" onClick=${() => pick(k, o)}>${o}</button>`)}</div>`;
  const send = async () => {
    if (!d.situation || !d.exp || !d.diplome || !d.dispo) { setErr("Indiquez votre situation, vos années d'expérience, votre plus haut diplôme et votre disponibilité."); return; }
    if (d.dispo === "À une date précise" && !d.dispo_date) { setErr("Indiquez la date à laquelle vous êtes disponible."); return; }
    if (!cv) { setErr("Joignez votre CV (Word, PDF ou photo)."); return; }
    setBusy(true);
    try {
      const cv_path = await uploadDoc("cvs", cv, "cv");
      const letter_path = lt ? await uploadDoc("cvs", lt, "lettre") : "";
      const photo_path = ph ? await uploadFile("cvs", ph, "photo") : "";
      const details = {}; Object.keys(d).forEach(k => { const v = d[k]; if (Array.isArray(v) ? v.length : String(v).trim()) details[k] = Array.isArray(v) ? v : String(v).trim(); });
      await q(sb.from("applications").insert({ job_id: j.id, applicant: uid(), message: msg.trim(), cv_path, letter_path, photo_path, details }));
      delete CACHE["my-apps"]; back(); refresh(); toast("Candidature envoyée à " + j.company + ".");
    } catch (e) { fail(e); }
    setBusy(false);
  };
  const jd = j.details || {};
  return html`<div class="overlay"><${OvHead} title=${"Postuler · " + j.company} />
    <div class="ov-body col" style="gap:14px">
      <div class="card col" style="gap:6px;background:var(--gold-soft);border:0"><b>${j.title}</b><span class="small" style="color:#5B4612">${[j.contract, j.place, jd.niveau && "Niveau : " + jd.niveau, jd.exp && "Expérience : " + jd.exp].filter(Boolean).join(" · ")}</span></div>
      <div class="row card"><${Avatar} p=${me} size=${42} /><span class="grow"><b>${fullName(me)}</b><br /><span class="small muted">Votre profil et votre photo de profil sont joints à la candidature</span></span></div>
      <b class="kind-tag">Vos coordonnées</b>
      <div class="pf-grid"><${Field} label="Téléphone"><input id="af-tel" class="input" inputmode="tel" value=${d.tel} onInput=${set("tel")} /><//><${Field} label="E-mail"><input id="af-mail" class="input" type="email" value=${d.mail} onInput=${set("mail")} /><//></div>
      <${Field} label="Commune de résidence"><input id="af-commune" class="input" value=${d.commune} onInput=${set("commune")} placeholder="Ex. Yopougon" /><//>
      <b class="kind-tag" style="margin-top:6px">Situation et expérience</b>
      <${Field} label="Situation actuelle" req>${chips("situation", AF_SITU)}<//>
      <${Field} label="Poste actuel ou dernier poste"><input id="af-poste" class="input" value=${d.poste} onInput=${set("poste")} placeholder="Ex. Comptable · Cabinet KPMG" /><//>
      <${Field} label="Années d'expérience" req>${chips("exp", AF_EXP)}<//>
      <b class="kind-tag" style="margin-top:6px">Formation</b>
      <${Field} label="Plus haut diplôme" req>${chips("diplome", OF.niveau.o)}<//>
      <div class="pf-grid"><${Field} label="Intitulé du diplôme"><input id="af-intitule" class="input" value=${d.intitule} onInput=${set("intitule")} placeholder="Ex. Licence en comptabilité" /><//><${Field} label="Établissement"><input id="af-ecole" class="input" value=${d.ecole} onInput=${set("ecole")} placeholder="Facultatif" /><//></div>
      <b class="kind-tag" style="margin-top:6px">Compétences</b>
      <${Field} label="Compétences principales"><input id="af-comp" class="input" value=${d.competences} onInput=${set("competences")} placeholder="Ex. Excel, Sage, fiscalité" /><//>
      <${Field} label="Langues parlées"><div class="row" style="gap:8px;flex-wrap:wrap">${AF_LANG.map(o => html`<button type="button" key=${o} class=${"chip" + (d.langues.includes(o) ? " on" : "")} style="margin:0" onClick=${() => togL(o)}>${o}</button>`)}</div><//>
      <${Field} label="Permis de conduire">${chips("permis", ["Oui", "Non"])}<//>
      <b class="kind-tag" style="margin-top:6px">Disponibilité</b>
      <${Field} label="Disponible" req>${chips("dispo", AF_DISPO)}<//>
      ${d.dispo === "À une date précise" && html`<${Field} label="À partir du"><input id="af-date" class="input" type="date" value=${d.dispo_date} onInput=${set("dispo_date")} /><//>`}
      <${Field} label="Prétentions salariales" hint="Facultatif."><input id="af-pret" class="input" value=${d.pretentions} onInput=${set("pretentions")} placeholder="Ex. 400 000 F par mois" /><//>
      <b class="kind-tag" style="margin-top:6px">Documents</b>
      <${Field} label="CV" req><${DocUpload} id="af-cv" label="Joindre mon CV" file=${cv} onFile=${setCv} /><//>
      <${Field} label="Lettre de motivation" hint="Facultatif."><${DocUpload} id="af-lt" label="Joindre ma lettre" file=${lt} onFile=${setLt} /><//>
      <${Field} label="Photo professionnelle" hint="Facultatif : photo de type identité, en buste, sur fond neutre."><${Upload} id="af-photo" icon="camera" label="Ajouter une photo" sub="Sinon, votre photo de profil est utilisée" preview=${phPrev} max=${900} onFile=${(b, u) => { setPh(b); setPhPrev(u); }} /><//>
      <${Field} label="Message de motivation"><textarea id="apply-msg" class="input" value=${msg} onInput=${e => setMsg(e.target.value)} placeholder="Pourquoi ce poste vous intéresse et ce que vous apporterez…"></textarea><//>
      ${err && html`<span class="err-msg">${err}</span>`}
      <${Busy} on=${busy} onClick=${send}>Envoyer ma candidature<//>
    </div></div>`;
}
/* Fiche d'une candidature reçue (recruteur) */
function AppCard({ a, j }) {
  const d = a.details || {}, m = appMatch(d, j.details);
  const [ph, setPh] = useState("");
  useEffect(() => { if (a.photo_path) signedUrl("cvs", a.photo_path).then(setPh, () => {}); }, [a.photo_path]);
  const open = async path => { try { window.open(await signedUrl("cvs", path), "_blank", "noopener"); } catch (e) { fail(e); } };
  const rows = [["Situation", d.situation], ["Poste actuel / dernier poste", d.poste], ["Expérience", d.exp], ["Diplôme", [d.diplome, d.intitule].filter(Boolean).join(" · ")], ["Établissement", d.ecole], ["Compétences", d.competences], ["Langues", (d.langues || []).join(", ")], ["Permis", d.permis], ["Disponibilité", d.dispo === "À une date précise" && d.dispo_date ? "À partir du " + d.dispo_date.split("-").reverse().join("/") : d.dispo], ["Prétentions", d.pretentions], ["Commune", d.commune], ["Téléphone", d.tel], ["E-mail", d.mail]].filter(r => r[1]);
  return html`<div class="card col" style="gap:10px">
    <span class="row">${ph ? html`<img src=${ph} alt="" style="width:46px;height:46px;border-radius:14px;object-fit:cover" />` : html`<${Avatar} p=${a.a} size=${46} />`}<span class="grow" style="min-width:0"><b>${fullName(a.a)}</b><br /><span class="tiny muted">${jobLine(a.a)} · ${ago(a.created_at)}</span></span></span>
    ${m !== null && html`<span class=${"pill " + (m ? "pill-ok" : "pill-grey")} style="align-self:flex-start">${m ? html`<${Icon} n="check" s=${13} w=${3} />Correspond au niveau demandé` : "En dessous du niveau demandé"}</span>`}
    ${rows.length > 0 && html`<div class="specs" style="margin:0;border-color:var(--line)"><dl>${rows.map(([l, v]) => html`<div key=${l}><dt>${l}</dt><dd>${v}</dd></div>`)}</dl></div>`}
    ${a.message && html`<p class="small" style="line-height:1.5;white-space:pre-wrap">${a.message}</p>`}
    <span class="row" style="gap:8px;flex-wrap:wrap">${a.cv_path && html`<button class="btn btn-line btn-sm grow" onClick=${() => open(a.cv_path)}><${Icon} n="file" s=${16} />Voir le CV</button>`}${a.letter_path && html`<button class="btn btn-line btn-sm grow" onClick=${() => open(a.letter_path)}><${Icon} n="file" s=${16} />Voir la lettre</button>`}<button class="btn btn-ink btn-sm grow" onClick=${() => { UI.sheet = null; openChat(a.applicant); }}>Écrire</button></span>
  </div>`;
}

/* ===== Événements : agenda (date, lieu, participants, rappel la veille) ===== */
const EV_KINDS = ["Conférence", "Séminaire", "Formation", "Réseautage", "Culte & veillée", "Concert", "Autre"];
const EV_SEL = "*, a:profiles!events_author_fkey(" + PROFILE_COLS + "), event_attendees(user_id)";
const MOIS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
const MOIS_C = ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."];
const JOURS = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];
function hm(d) { const x = new Date(d); return String(x.getHours()).padStart(2, "0") + "h" + String(x.getMinutes()).padStart(2, "0"); }
function evDay(d) { const x = new Date(d); const j = JOURS[x.getDay()]; return j[0].toUpperCase() + j.slice(1) + " " + x.getDate() + " " + MOIS[x.getMonth()] + (x.getFullYear() !== new Date().getFullYear() ? " " + x.getFullYear() : ""); }
function evTime(x) { return hm(x.starts_at) + (x.ends_at ? " – " + (new Date(x.ends_at).toDateString() === new Date(x.starts_at).toDateString() ? hm(x.ends_at) : evDay(x.ends_at) + " " + hm(x.ends_at)) : ""); }
function evPlace(x) { return x.mode === "online" ? "En ligne" : [x.place, x.city].filter(Boolean).join(", "); }
function evPast(x) { return new Date(x.ends_at || x.starts_at).getTime() < Date.now(); }
function evGoing(x) { return (x.event_attendees || []).some(a => a.user_id === uid()); }
function evCount(x) { return (x.event_attendees || []).length; }
function evFull(x) { return !!x.capacity && evCount(x) >= x.capacity; }
function EvDate({ d, big }) {
  const x = new Date(d);
  return html`<span class=${"ev-date" + (big ? " big" : "")}><b>${x.getDate()}</b><span>${MOIS_C[x.getMonth()]}</span></span>`;
}
async function evToggle(x) {
  try {
    if (evGoing(x)) { await q(sb.from("event_attendees").delete().eq("event_id", x.id).eq("user_id", uid())); toast("Vous ne participez plus à cet événement."); }
    else { await q(sb.from("event_attendees").insert({ event_id: x.id, user_id: uid() })); toast("C'est noté ! Vous recevrez un rappel la veille."); }
    for (const k in CACHE) if (/^ev/.test(k) || k === "posts") delete CACHE[k];
    refresh();
  } catch (e) { fail(e); }
}
function evIcs(x) {
  const z = d => new Date(d).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const esc = s => String(s || "").replace(/([,;\\])/g, "\\$1").replace(/\n/g, "\\n");
  const end = x.ends_at || new Date(new Date(x.starts_at).getTime() + 2 * 3600e3).toISOString();
  const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Force Chretienne//FR", "BEGIN:VEVENT", "UID:" + x.id + "@forcechretienne.com", "DTSTAMP:" + z(new Date()), "DTSTART:" + z(x.starts_at), "DTEND:" + z(end),
    "SUMMARY:" + esc(x.title), "LOCATION:" + esc(x.mode === "online" ? x.online_url : evPlace(x)), "DESCRIPTION:" + esc(x.description), "BEGIN:VALARM", "TRIGGER:-PT2H", "ACTION:DISPLAY", "DESCRIPTION:" + esc(x.title), "END:VALARM", "END:VEVENT", "END:VCALENDAR"].join("\r\n");
  const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" })); a.download = "evenement.ics"; document.body.appendChild(a); a.click(); a.remove();
}
function EventCard({ x }) {
  const going = evGoing(x), n = evCount(x), past = evPast(x);
  return html`<button class="card ev-card" onClick=${() => push("event", { id: x.id })}>
    <${EvDate} d=${x.starts_at} />
    <span class="grow col" style="gap:5px;min-width:0;text-align:left">
      <span class="row" style="gap:6px;flex-wrap:wrap"><span class="pill pill-gold">${x.kind}</span>${going && !past && html`<span class="pill pill-ok">Vous participez</span>`}${past && html`<span class="pill pill-grey">Passé</span>`}${!past && evFull(x) && !going && html`<span class="pill pill-grey">Complet</span>`}</span>
      <b style="font-size:15px;line-height:1.3">${x.title}</b>
      <span class="tiny muted">${evDay(x.starts_at)} · ${evTime(x)}</span>
      <span class="row tiny" style="gap:5px;color:#5B4612"><${Icon} n=${x.mode === "online" ? "eye" : "pin"} s=${14} c="#8E6A1C" />${evPlace(x) || "Lieu à préciser"}</span>
      <span class="tiny muted">${n} participant${n > 1 ? "s" : ""}${x.capacity ? " · " + x.capacity + " places" : ""}</span>
    </span>
    ${x.image_url && html`<img class="ev-thumb" src=${x.image_url} alt="" loading="lazy" />`}
  </button>`;
}
function Events() {
  const [seg, setSeg0] = useState(UI.evSeg || "next");
  const setSeg = v => { UI.evSeg = v; setSeg0(v); };
  const [k, setK] = useState("Tout"); const [city, setCity] = useState("");
  const d = useData("ev-list", () => q(sb.from("events").select(EV_SEL).order("starts_at").limit(400)));
  const all = d.data || [];
  const next = all.filter(x => !evPast(x));
  const mine = all.filter(x => x.author === uid() || evGoing(x)).sort((a, b) => evPast(a) - evPast(b) || (evPast(a) ? new Date(b.starts_at) - new Date(a.starts_at) : new Date(a.starts_at) - new Date(b.starts_at)));
  const cities = [...new Set(next.map(x => x.mode === "online" ? "En ligne" : x.city).filter(Boolean))].sort();
  const list = seg === "mine" ? mine : next.filter(x => (k === "Tout" || x.kind === k) && (!city || (city === "En ligne" ? x.mode === "online" : x.city === city)));
  return html`<div>
    <div class="row" style="justify-content:space-between;margin:18px 0 10px"><span><h2 style="font-size:20px">Événements</h2><span class="tiny muted">Conférences, séminaires, rencontres, cultes</span></span><button class="btn btn-gold btn-sm" onClick=${() => push("eventForm")}><${Icon} n="plus" s=${17} w=${2.6} />Créer</button></div>
    <div class="seg" style="margin-bottom:10px"><button class=${seg === "next" ? "on" : ""} onClick=${() => setSeg("next")}>À venir</button><button class=${seg === "mine" ? "on" : ""} onClick=${() => setSeg("mine")}>Mes événements${mine.filter(x => !evPast(x)).length ? " (" + mine.filter(x => !evPast(x)).length + ")" : ""}</button></div>
    ${seg === "next" && html`<div class="chips">${["Tout"].concat(EV_KINDS).map(x => html`<button key=${x} class=${"chip" + (x === k ? " on" : "")} onClick=${() => setK(x)}>${x}</button>`)}</div>
      ${cities.length > 1 && html`<div class="chips" style="margin-top:6px">${cities.map(x => html`<button key=${x} class=${"chip" + (x === city ? " on" : "")} style="font-size:13px" onClick=${() => setCity(city === x ? "" : x)}><${Icon} n="pin" s=${13} />${x}</button>`)}</div>`}`}
    ${d.loading && !d.data && html`<${Loading} />`}
    <div class="ev-list">${list.map(x => html`<${EventCard} key=${x.id} x=${x} />`)}</div>
    ${!d.loading && !list.length && (seg === "mine"
      ? html`<${Empty} icon="calendar" title="Aucun événement pour vous" text="Les événements que vous créez ou auxquels vous participez apparaîtront ici."><button class="btn btn-gold" onClick=${() => setSeg("next")}>Voir les événements à venir</button><//>`
      : html`<${Empty} icon="calendar" title=${all.length ? "Aucun événement avec ces filtres" : "Aucun événement à venir"} text="Conférence, séminaire, rencontre ou culte : annoncez le prochain événement à la communauté."><button class="btn btn-gold" onClick=${() => push("eventForm")}>Créer un événement</button><//>`)}
  </div>`;
}
function EventView({ id }) {
  const d = useData("ev:" + id, () => q(sb.from("events").select("*, a:profiles!events_author_fkey(" + PROFILE_COLS + "), event_attendees(user_id, created_at, p:profiles!event_attendees_user_id_fkey(" + PROFILE_COLS + "))").eq("id", id).maybeSingle()));
  const x = d.data;
  if (d.loading && !x) return html`<div class="overlay"><${OvHead} title="Événement" /><${Loading} /></div>`;
  if (!x) return html`<div class="overlay"><${OvHead} title="Événement" /><div class="ov-body"><${Empty} icon="calendar" title="Événement introuvable" text="Il a peut-être été annulé par son organisateur." /></div></div>`;
  const mine = x.author === uid(), going = evGoing(x), past = evPast(x), n = evCount(x), full = evFull(x);
  const del = () => openSheet("confirm", { title: "Supprimer cet événement ?", text: n ? "Les " + n + " participant" + (n > 1 ? "s seront prévenus" : " sera prévenu") + " de l'annulation." : "Il disparaîtra de l'agenda et du fil.", ok: "Supprimer", fn: async () => { await q(sb.from("events").delete().eq("id", x.id)); for (const k in CACHE) if (/^ev/.test(k) || k === "posts") delete CACHE[k]; UI.stack = []; UI.opp = "events"; UI.tab = "opps"; toast("Événement supprimé."); } });
  const share = () => { const t = x.title + "\n" + evDay(x.starts_at) + " · " + evTime(x) + "\n" + evPlace(x) + "\n\n— Événement sur Force Chrétienne"; if (navigator.share) navigator.share({ text: t }).catch(() => {}); else if (navigator.clipboard) navigator.clipboard.writeText(t).then(() => toast("Texte copié.")); };
  const map = x.mode !== "online" && evPlace(x) ? "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(evPlace(x)) : "";
  const people = (x.event_attendees || []).slice().sort((a, b) => new Date(a.created_at) - new Date(b.created_at));
  return html`<div class="overlay wide"><${OvHead} title="Événement" right=${html`<button class="icon-btn" aria-label="Partager l'événement" onClick=${share}><${Icon} n="share" s=${19} /></button>`} />
    <div class="ov-body col" style="gap:14px">
      ${x.image_url && html`<div style="border-radius:18px;overflow:hidden;background:var(--soft)"><img src=${x.image_url} alt=${"Affiche : " + x.title} style="width:100%;display:block;max-height:460px;object-fit:cover" /></div>`}
      <span class="row" style="gap:6px;flex-wrap:wrap"><span class="pill pill-gold">${x.kind}</span>${past && html`<span class="pill pill-grey">Événement passé</span>`}${!past && full && html`<span class="pill pill-grey">Complet</span>`}</span>
      <h1 style="font-size:23px;line-height:1.25">${x.title}</h1>
      <div class="card col" style="gap:12px;background:var(--soft);border:0">
        <div class="row" style="gap:12px;align-items:center"><${EvDate} d=${x.starts_at} big /><span class="col" style="gap:2px"><b>${evDay(x.starts_at)}</b><span class="small muted">${evTime(x)}</span></span></div>
        <div class="row" style="gap:10px;align-items:flex-start"><span class="ev-ic"><${Icon} n=${x.mode === "online" ? "eye" : "pin"} s=${18} c="#8E6A1C" /></span><span class="col grow" style="gap:4px"><b>${x.mode === "online" ? "En ligne" : evPlace(x) || "Lieu à préciser"}</b>
          ${map && html`<a class="link small" href=${map} target="_blank" rel="noopener">Voir sur la carte</a>`}
          ${x.mode === "online" && x.online_url && (going || mine) && html`<a class="link small" href=${x.online_url} target="_blank" rel="noopener">Rejoindre en ligne</a>`}
          ${x.mode === "online" && x.online_url && !going && !mine && html`<span class="tiny muted">Le lien apparaît quand vous participez.</span>`}</span></div>
        <div class="row" style="gap:10px;align-items:center"><span class="ev-ic"><${Icon} n="users" s=${18} c="#8E6A1C" /></span><b>${n} participant${n > 1 ? "s" : ""}${x.capacity ? " sur " + x.capacity + " places" : ""}</b></div>
      </div>
      ${!past && (going
        ? html`<div class="col" style="gap:8px"><div class="demo-note" style="background:var(--ok-soft);color:var(--ok)"><b>Vous participez.</b> Un rappel vous sera envoyé la veille.</div><span class="row" style="gap:8px;flex-wrap:wrap"><button class="btn btn-line grow" onClick=${() => evIcs(x)}><${Icon} n="calendar" s=${17} />Ajouter à mon agenda</button><button class="btn btn-line grow" onClick=${() => evToggle(x)}>Je ne participe plus</button></span></div>`
        : !mine && html`<${Busy} cls="btn btn-gold btn-block" disabled=${full} onClick=${() => evToggle(x)}>${full ? "Complet" : html`<${Icon} n="check" s=${18} />Je participe`}<//>`)}
      ${x.description && html`<div class="col" style="gap:6px"><b>À propos</b><p style="line-height:1.6;white-space:pre-wrap">${x.description}</p></div>`}
      <button class="row card" style="gap:12px;text-align:left" onClick=${() => push("profile", { id: x.author })}><${Avatar} p=${x.a} size=${44} /><span class="grow col" style="gap:2px;min-width:0"><span class="tiny muted">Organisé par</span><b>${fullName(x.a)}</b><span class="tiny muted">${jobLine(x.a)}</span></span></button>
      ${!mine && !past && html`<button class="btn btn-line btn-block" onClick=${() => openChat(x.author)}><${Icon} n="chat" s=${17} />Contacter l'organisateur</button>`}
      ${(mine || isAdmin()) && html`<div class="col" style="gap:10px"><b>Participants (${n})</b>
        ${people.length ? people.map(a => html`<button key=${a.user_id} class="row" style="gap:10px;border:0;background:none;padding:4px 0;text-align:left" onClick=${() => push("profile", { id: a.user_id })}><${Avatar} p=${a.p} size=${36} /><span class="grow col" style="min-width:0"><b class="small">${fullName(a.p)}</b><span class="tiny muted">${jobLine(a.p)}</span></span></button>`) : html`<span class="small muted">Personne pour le moment. Partagez l'événement pour le faire connaître.</span>`}</div>`}
      ${(mine || isAdmin()) && html`<span class="row" style="gap:8px">${mine && html`<button class="btn btn-line grow" onClick=${() => push("eventForm", { edit: x })}><${Icon} n="edit" s=${16} />Modifier</button>`}<button class="btn btn-danger grow" onClick=${del}><${Icon} n="trash" s=${16} />Supprimer</button></span>`}
    </div></div>`;
}
function dIn(d) { const x = new Date(d); return x.getFullYear() + "-" + String(x.getMonth() + 1).padStart(2, "0") + "-" + String(x.getDate()).padStart(2, "0"); }
function tIn(d) { const x = new Date(d); return String(x.getHours()).padStart(2, "0") + ":" + String(x.getMinutes()).padStart(2, "0"); }
function EventForm({ edit }) {
  const e0 = edit || {};
  const [f, setF] = useState({ title: e0.title || "", kind: e0.kind || "Conférence", day: e0.starts_at ? dIn(e0.starts_at) : "", start: e0.starts_at ? tIn(e0.starts_at) : "", end: e0.ends_at ? tIn(e0.ends_at) : "",
    mode: e0.mode || "place", place: e0.place || "", city: e0.city || "", online_url: e0.online_url || "", capacity: e0.capacity ? String(e0.capacity) : "", description: e0.description || "" });
  const [img, setImg] = useState(null); const [prev, setPrev] = useState(e0.image_url || "");
  const [err, setErr] = useState(""); const [busy, setBusy] = useState(false);
  const set = k => e => setF(Object.assign({}, f, { [k]: e.target.value }));
  const setv = (k, v) => setF(Object.assign({}, f, { [k]: v }));
  const submit = async () => {
    setErr("");
    if (f.title.trim().length < 3) { setErr("Donnez un titre à l'événement."); return; }
    if (!f.day || !f.start) { setErr("Indiquez la date et l'heure de début."); return; }
    const starts = new Date(f.day + "T" + f.start);
    if (isNaN(starts)) { setErr("Date ou heure invalide."); return; }
    if (!edit && starts.getTime() < Date.now() - 3600e3) { setErr("La date de l'événement est déjà passée."); return; }
    let ends = null; if (f.end) { ends = new Date(f.day + "T" + f.end); if (ends <= starts) ends = new Date(ends.getTime() + 86400e3); }
    if (f.mode === "place" && !f.place.trim() && !f.city.trim()) { setErr("Indiquez le lieu de l'événement."); return; }
    if (f.mode === "online" && !/^https?:\/\/\S+\.\S+/.test(f.online_url.trim())) { setErr("Collez le lien de la réunion en ligne (Zoom, Meet, YouTube…), commençant par https://"); return; }
    const cap = f.capacity ? parseInt(f.capacity, 10) : null;
    if (f.capacity && (!cap || cap < 1)) { setErr("Le nombre de places doit être un nombre."); return; }
    setBusy(true);
    try {
      const image_url = img ? publicUrl("posts", await uploadFile("posts", img, "evenement")) : prev;
      const row = { title: f.title.trim(), kind: f.kind, starts_at: starts.toISOString(), ends_at: ends ? ends.toISOString() : null, mode: f.mode, place: f.mode === "place" ? f.place.trim() : "", city: f.mode === "place" ? f.city.trim() : "",
        online_url: f.mode === "online" ? f.online_url.trim() : "", capacity: cap, description: f.description.trim(), image_url };
      let id = edit && edit.id;
      if (edit) await q(sb.from("events").update(row).eq("id", edit.id));
      else { const r = await q(sb.from("events").insert(Object.assign({ author: uid() }, row)).select("id").single()); id = r.id; }
      for (const k in CACHE) if (/^ev/.test(k) || k === "posts") delete CACHE[k];
      UI.stack = []; UI.opp = "events"; UI.evSeg = "next"; UI.tab = "opps"; push("event", { id }); refresh();
      toast(edit ? "Événement modifié." + (edit.event_attendees && edit.event_attendees.length ? " Les participants sont prévenus si la date ou le lieu a changé." : "") : "Votre événement est publié dans l'agenda et dans le fil.");
    } catch (e) { fail(e); }
    setBusy(false);
  };
  return html`<div class="overlay"><${OvHead} title=${edit ? "Modifier l'événement" : "Créer un événement"} />
    <div class="ov-body col" style="gap:14px">
      <${Field} label="Type d'événement"><div class="chips" style="margin:0;padding:0;flex-wrap:wrap">${EV_KINDS.map(x => html`<button key=${x} class=${"chip" + (f.kind === x ? " on" : "")} onClick=${() => setv("kind", x)}>${x}</button>`)}</div><//>
      <${Field} label="Titre" req><input id="ev-title" class="input" maxlength="140" value=${f.title} onInput=${set("title")} placeholder="Ex. Petit-déjeuner des entrepreneurs chrétiens" /><//>
      <div class="pf-grid">
        <${Field} label="Date" req><input id="ev-day" type="date" class="input" value=${f.day} onInput=${set("day")} /><//>
        <${Field} label="Heure de début" req><input id="ev-start" type="time" class="input" value=${f.start} onInput=${set("start")} /><//>
        <${Field} label="Heure de fin" hint="Facultatif"><input id="ev-end" type="time" class="input" value=${f.end} onInput=${set("end")} /><//>
        <${Field} label="Nombre de places" hint="Laissez vide si illimité"><input id="ev-cap" class="input" inputmode="numeric" value=${f.capacity} onInput=${e => setv("capacity", e.target.value.replace(/\D/g, ""))} placeholder="Ex. 80" /><//>
      </div>
      <${Field} label="Où ?"><div class="seg"><button class=${f.mode === "place" ? "on" : ""} onClick=${() => setv("mode", "place")}>Sur place</button><button class=${f.mode === "online" ? "on" : ""} onClick=${() => setv("mode", "online")}>En ligne</button></div><//>
      ${f.mode === "place" ? html`<div class="pf-grid">
          <${Field} label="Lieu" req><input id="ev-place" class="input" value=${f.place} onInput=${set("place")} placeholder="Ex. Salle polyvalente, Église …" /><//>
          <${Field} label="Commune / ville"><input id="ev-city" class="input" value=${f.city} onInput=${set("city")} placeholder="Ex. Cocody" /><//>
        </div>`
        : html`<${Field} label="Lien de la réunion" req hint="Visible seulement par les participants."><input id="ev-url" class="input" inputmode="url" value=${f.online_url} onInput=${set("online_url")} placeholder="https://…" /><//>`}
      <${Field} label="Description"><textarea id="ev-desc" class="input" value=${f.description} onInput=${set("description")} placeholder="Programme, intervenants, public visé, tenue, participation aux frais…"></textarea><//>
      ${prev ? html`<div style="position:relative"><img src=${prev} alt="Affiche" style="width:100%;border-radius:16px;display:block;max-height:340px;object-fit:cover" /><button class="icon-btn" aria-label="Retirer l'affiche" style="position:absolute;top:8px;right:8px;background:#fff" onClick=${() => { setImg(null); setPrev(""); }}><${Icon} n="trash" s=${17} /></button></div>`
        : html`<${Upload} id="ev-img" icon="photo" label="Ajouter une affiche" sub="Facultatif · elle s'affiche dans le fil et l'agenda" max=${1400} onFile=${(b, u) => { setImg(b); setPrev(u); }} />`}
      <span class="tiny muted" style="line-height:1.5">L'événement est publié dans l'agenda et dans le fil. Les participants reçoivent un rappel sur leur téléphone la veille.</span>
      ${err && html`<span class="err-msg">${err}</span>`}
      <${Busy} on=${busy} onClick=${submit}>${edit ? "Enregistrer les modifications" : "Publier l'événement"}<//>
    </div></div>`;
}

/* ===== Joyau : la marketplace intégrée ===== */
const HERO = [
  { tag: "NOUVEAU", title: "Achetez aux membres, en un message.", text: "Choisissez, puis commandez directement sur WhatsApp", img: "sac", bg: "#0B1B3F", fg: "#fff", sub: "#C7D4F0", d1: "#1D4ED8", d2: "#3B82F6", tagBg: "#1D4ED8", tagFg: "#fff", goBg: "#fff", goFg: "#0B1B3F", go: "Voir les annonces", act: { cat: "Tout" } },
  { tag: "MODE", title: "Wax, sacs et baskets.", text: "Les créateurs de la communauté", img: "robe", bg: "#D62839", fg: "#fff", sub: "#FFE4E7", d1: "#E8475A", d2: "#FFC93C", tagBg: "#FFC93C", tagFg: "#0B1B3F", goBg: "#0B1B3F", goFg: "#fff", go: "Découvrir", act: { cat: "Mode" } },
  { tag: "BIJOUX & MONTRES", title: "Des cadeaux qui brillent.", text: "Colliers, montres et parures", img: "collier", bg: "#EAF1FF", fg: "#0B1B3F", sub: "#33405C", d1: "#DBE6FF", d2: "#1D4ED8", tagBg: "#1D4ED8", tagFg: "#fff", goBg: "#1D4ED8", goFg: "#fff", go: "Voir", act: { cat: "Bijoux & Montres" } }
];
const ADS1 = [
  { tag: "SAVEURS D'ICI", title: "Le goût du pays, commandé en un message.", text: "Attiéké, bissap, gâteaux maison", img: "attieke", bg: "#D62839", fg: "#fff", sub: "#FFE4E7", d1: "#E8475A", d2: "#FFC93C", tagBg: "#FFC93C", tagFg: "#0B1B3F", goBg: "#FFC93C", goFg: "#0B1B3F", go: "Commander", act: { cat: "Gastronomie" } },
  { tag: "IMMOBILIER", title: "Votre prochain chez-vous est sur Joyau.", text: "Terrains, maisons, magasins, hôtels et résidences", img: "immo", bg: "#0B1B3F", fg: "#fff", sub: "#C7D4F0", d1: "#1D4ED8", d2: "#3B82F6", tagBg: "#1D4ED8", tagFg: "#fff", goBg: "#fff", goFg: "#0B1B3F", go: "Voir les biens", act: { cat: "Immobilier" } },
  { tag: "PRESTATIONS DE SERVICES", title: "Un artisan de confiance, en un message.", text: "Menuisiers, plombiers, ferronniers, faniko…", img: "menuiserie", bg: "#FFC93C", fg: "#0B1B3F", sub: "#4A3A10", d1: "#FFD96B", d2: "#D62839", tagBg: "#D62839", tagFg: "#fff", goBg: "#0B1B3F", goFg: "#fff", go: "Trouver un pro", act: { cat: "Services" } }
];
const ADS2 = [
  { tag: "HIGH-TECH", title: "Le bon smartphone, au juste prix.", text: "Téléphones et accessoires des vendeurs membres", img: "telephone", bg: "#1D4ED8", fg: "#fff", sub: "#DCE7FF", d1: "#2563EB", d2: "#60A5FA", tagBg: "#FFC93C", tagFg: "#0B1B3F", goBg: "#fff", goFg: "#1D4ED8", go: "Voir les offres", act: { cat: "Téléphones" } },
  { tag: "BEAUTÉ", title: "Prenez soin de vous.", text: "Parfums, soins et cosmétiques", img: "parfum", bg: "#D62839", fg: "#fff", sub: "#FFE4E7", d1: "#E8475A", d2: "#FFC93C", tagBg: "#fff", tagFg: "#D62839", goBg: "#0B1B3F", goFg: "#fff", go: "Je découvre", act: { cat: "Beauté" } },
  { tag: "VOTRE PUB ICI", title: "Votre boutique mérite cette place.", text: "Gratuit et sans commission, ouvert à tous", img: "blender", bg: "#FFC93C", fg: "#0B1B3F", sub: "#4A3A10", d1: "#FFD96B", d2: "#1D4ED8", tagBg: "#0B1B3F", tagFg: "#fff", goBg: "#1D4ED8", goFg: "#fff", go: "Ouvrir ma boutique", act: { shop: true } }
];
if (JOYAU_MODE) {
  HERO[0].title = "Achetez en confiance, en un message.";
  HERO[1].text = "Les créateurs d'ici";
  ADS2.forEach(x => { if (x.tag === "HIGH-TECH") x.text = "Téléphones et accessoires de nos vendeurs"; });
}
const PROD_SEL = "*, shops(id,name,city,whatsapp,tel,owner,verified,status,kind,metier,zone,experience)";
const fetchProducts = () => q(sb.from("products").select(PROD_SEL).eq("status", "online").order("created_at", { ascending: false }).limit(300));

function runAct(a) {
  if (a.product) push("product", { id: a.product });
  else if (a.shop) openShop();
  else if (a.cat) { UI.jcat = a.cat; if (a.cat !== "Tout") armBack(); rerender(); setTimeout(() => { const el = document.getElementById("j-annonces"); if (el) el.scrollIntoView({ behavior: "smooth" }); }, 40); }
}
/* Vendre sur Joyau : ouvert à tous (compte vendeur), la boutique est validée par l'administrateur */
function openShop() {
  if (!S.session) { push("sellerAuth", { mode: "signup" }); return; }
  if (!S.me) { push("sellerAuth", { mode: "profile" }); return; }
  if (!canSell()) { if (isSeller() || JOYAU_MODE) toast("Votre compte ne permet pas de vendre pour le moment. Contactez " + SUPPORT + "."); else openSheet("join", { what: "La vente sur Joyau" }); return; }
  push("shop");
}
function SellerBadge({ shop, light }) {
  if (shop.verified) return html`<span class="row" style="gap:4px;display:inline-flex;align-items:center"><${Verified} s=${14} /><span>${JOYAU_MODE ? "Vendeur vérifié" : "Membre vérifié Force Chrétienne"}</span></span>`;
  return html`<span style=${light ? "" : "color:var(--j-muted)"}>Vendeur Joyau</span>`;
}

/* Compte vendeur Joyau (sans adhésion à Force Chrétienne) */
/* Vendeurs sans e-mail : le numéro WhatsApp sert d'identifiant (adresse interne jamais utilisée pour écrire) */
const PHONE_DOMAIN = "@joyau.invalid";
const phoneLogin = p => { let d = String(p || "").replace(/\D/g, ""); if (d.slice(0, 2) === "00") d = d.slice(2); if (d.length === 10) d = "225" + d; return d + PHONE_DOMAIN; };
const isPhoneAccount = e => String(e || "").endsWith(PHONE_DOMAIN);
const telNumber = p => String(p || "").replace(/\D/g, "").length >= 8 ? waNumber(p) : "";
async function joyauAuth(body) {
  const tok = (S.session && S.session.access_token) || window.FC_CONFIG.supabaseKey;
  const r = await fetch(window.FC_CONFIG.supabaseUrl + "/functions/v1/joyau-auth", { method: "POST", headers: { "Content-Type": "application/json", apikey: window.FC_CONFIG.supabaseKey, Authorization: "Bearer " + tok }, body: JSON.stringify(body) });
  let d = {}; try { d = await r.json(); } catch (e) {}
  if (!r.ok || d.error) throw new Error(d.error || "Service momentanément indisponible. Réessayez dans un instant.");
  return d;
}
function SellerAuth({ mode }) {
  const draft = (() => { try { return JSON.parse(localStorage.getItem("fc-seller-draft") || "{}"); } catch (e) { return {}; } })();
  const [m, setM] = useState(mode || "signup");
  const [f, setF] = useState({ prenoms: draft.prenoms || "", nom: draft.nom || "", whatsapp: draft.whatsapp || "", tel: draft.tel || "", ville: draft.ville || "", email: "", pw: "" });
  const [asked, setAsked] = useState(false);
  const [err, setErr] = useState(""); const [busy, setBusy] = useState(false); const [check, setCheck] = useState(false); const [sent, setSent] = useState(false);
  const set = k => e => setF(Object.assign({}, f, { [k]: e.target.value }));
  const finish = () => { UI.stack = UI.stack.filter(o => o.type !== "sellerAuth"); if (!JOYAU_MODE && !isMember()) { S.guest = true; UI.tab = "joyau"; } if (canSell()) push("shop"); else { if (isSeller() || JOYAU_MODE) toast("Votre compte ne permet pas de vendre pour le moment. Contactez " + SUPPORT + "."); refresh(); } };
  const saveProfile = async userId => {
    await q(sb.from("profiles").insert({ id: userId, account_type: "seller", nom: f.nom.trim().toUpperCase(), prenoms: f.prenoms.trim(), whatsapp: f.whatsapp.trim(), tel: f.tel.trim() || f.whatsapp.trim(), ville: f.ville.trim() }));
    try { localStorage.removeItem("fc-seller-draft"); } catch (e) {}
    await loadMe();
  };
  const idOk = () => {
    if (!f.prenoms.trim() || !f.nom.trim()) return "Indiquez votre nom et vos prénoms.";
    if (f.whatsapp.replace(/\D/g, "").length < 8) return "Indiquez un numéro WhatsApp valide : les commandes arriveront sur ce numéro.";
    return "";
  };
  const submit = async e => {
    e.preventDefault(); setErr("");
    if (m !== "login" && m !== "forgot") { const x = idOk(); if (x) { setErr(x); return; } }
    const id = f.email.trim(), byMail = id.includes("@");
    if (m !== "profile") {
      if (m === "signup" ? id && !/^\S+@\S+\.\S+$/.test(id) : byMail ? !/^\S+@\S+\.\S+$/.test(id) : id.replace(/\D/g, "").length < 8) { setErr(m === "signup" ? "Cette adresse e-mail n'est pas valide (ou laissez la case vide)." : "Saisissez votre e-mail ou votre numéro WhatsApp."); return; }
      if (m === "signup" && f.pw.length < 8) { setErr("Le mot de passe doit contenir au moins 8 caractères."); return; }
      if (m === "login" && !f.pw) { setErr("Saisissez votre mot de passe."); return; }
    }
    setBusy(true);
    try {
      if (m === "forgot" && !byMail) { const ok = await q(sb.rpc("ask_password_reset", { p_phone: id })); if (ok) setAsked(true); else setErr("Aucun compte sans e-mail n'est lié à ce numéro. Si vous vous êtes inscrit avec un e-mail, saisissez votre e-mail."); }
      else if (m === "forgot") { await q(sb.auth.resetPasswordForEmail(id, { redirectTo: location.origin + (JOYAU_MODE ? JOYAU_HOME : "/") })); setSent(true); }
      else if (m === "signup" && !id) {
        try { localStorage.setItem("fc-seller-draft", JSON.stringify({ prenoms: f.prenoms, nom: f.nom, whatsapp: f.whatsapp, tel: f.tel, ville: f.ville })); } catch (x) {}
        const r = await joyauAuth({ action: "signup", phone: f.whatsapp, password: f.pw });
        const d = await q(sb.auth.signInWithPassword({ email: r.email, password: f.pw }));
        S.session = d.session; await saveProfile(d.user.id); toast("Compte vendeur créé !"); finish();
      }
      else if (m === "signup") {
        try { localStorage.setItem("fc-seller-draft", JSON.stringify({ prenoms: f.prenoms, nom: f.nom, whatsapp: f.whatsapp, tel: f.tel, ville: f.ville })); } catch (x) {}
        const d = await q(sb.auth.signUp({ email: id, password: f.pw, options: { emailRedirectTo: location.origin + (JOYAU_MODE ? JOYAU_HOME : "/") } }));
        if (d.user && d.user.identities && d.user.identities.length === 0) setErr("Un compte existe déjà avec cet e-mail. Connectez-vous.");
        else if (!d.session) setCheck(true);
        else { S.session = d.session; await saveProfile(d.user.id); toast("Compte vendeur créé !"); finish(); }
      } else if (m === "login") {
        const d = await q(sb.auth.signInWithPassword({ email: byMail ? id : phoneLogin(id), password: f.pw }));
        S.session = d.session; await loadMe();
        if (!S.me) setM("profile"); else finish();
      } else { await saveProfile(uid()); toast("Compte vendeur créé !"); finish(); }
    } catch (x) { setErr(errText(x)); }
    setBusy(false);
  };
  if (check) return html`<div class="overlay j-scope"><${OvHead} title="Vendre sur Joyau" /><div class="ov-body col" style="gap:14px;align-items:center;text-align:center">
    <span style="width:90px;height:90px;border-radius:28px;background:#FFF7DD;display:flex;align-items:center;justify-content:center"><${Icon} n="mail" s=${44} c="#1F3FC4" /></span>
    <h2 style="font-size:22px">Confirmez votre e-mail</h2>
    <p class="muted" style="line-height:1.55">Nous avons envoyé un lien à <b style="color:var(--ink)">${f.email}</b>. Ouvrez-le, puis connectez-vous pour ouvrir votre boutique.</p>
    <button class="btn btn-j btn-block" onClick=${() => { setCheck(false); setM("login"); }}>J'ai confirmé, me connecter</button></div></div>`;
  return html`<div class="overlay j-scope"><${OvHead} title=${m === "login" ? "Espace vendeur" : "Vendre sur Joyau"} />
    <form class="ov-body col" style="gap:14px" onSubmit=${submit}>
      ${m === "signup" && html`<div style="background:#1D4ED8;color:#fff;border-radius:20px;padding:18px" class="col"><b style="font-family:var(--f-head);font-size:20px">Ouvrez votre boutique, c'est gratuit</b><span class="small" style="color:#DCE7FF;line-height:1.5">Créez votre compte vendeur, présentez votre boutique : l'administrateur la valide, puis vos produits sont publiés instantanément. Les commandes arrivent sur votre WhatsApp.</span></div>`}
      ${m === "login" && html`<h2 style="font-size:22px">Heureux de vous revoir</h2><p class="small muted" style="margin-top:-8px">${JOYAU_MODE ? "Connectez-vous à votre compte vendeur Joyau." : "Vendeur Joyau ou membre de Force Chrétienne : connectez-vous avec votre compte."}</p>`}
      ${m === "profile" && html`<h2 style="font-size:22px">Vos informations de vendeur</h2>`}
      ${m === "forgot" && html`<h2 style="font-size:22px">Mot de passe oublié</h2><p class="small muted" style="margin-top:-8px;line-height:1.5">Entrez votre e-mail : vous recevrez un lien pour choisir un nouveau mot de passe. Inscrit sans e-mail ? Entrez votre numéro WhatsApp : l'administrateur de Joyau vous enverra un mot de passe provisoire sur WhatsApp.</p>`}
      ${m !== "login" && m !== "forgot" && html`
        <div class="row" style="gap:10px;align-items:flex-start"><span class="grow"><${Field} label="Prénoms" req><input id="sa-prenoms" class="input" value=${f.prenoms} onInput=${set("prenoms")} autocomplete="given-name" /><//></span><span class="grow"><${Field} label="Nom" req><input id="sa-nom" class="input" value=${f.nom} onInput=${set("nom")} autocomplete="family-name" /><//></span></div>
        <${Field} label="Numéro WhatsApp" req hint="Les commandes des acheteurs arrivent sur ce numéro."><input id="sa-wa" class="input" type="tel" inputmode="tel" value=${f.whatsapp} onInput=${set("whatsapp")} placeholder="07 00 00 00 00" /><//>
        <${Field} label="Numéro de téléphone (appels)" hint="Facultatif : si vous le laissez vide, on utilise votre numéro WhatsApp."><input id="sa-tel" class="input" type="tel" inputmode="tel" autocomplete="tel" value=${f.tel} onInput=${set("tel")} placeholder="07 00 00 00 00" /><//>
        <${Field} label="Ville ou quartier"><input id="sa-ville" class="input" value=${f.ville} onInput=${set("ville")} placeholder="Abidjan, Cocody" /><//>`}
      ${m !== "profile" && html`
        ${m === "signup" ? html`<${Field} label="E-mail (facultatif)" hint="Utile pour récupérer vous-même votre mot de passe. Sans e-mail, vous vous connecterez avec votre numéro WhatsApp."><input id="sa-email" class="input" type="email" autocomplete="email" value=${f.email} onInput=${set("email")} placeholder="nom@exemple.com" /><//>`
          : html`<${Field} label="E-mail ou numéro WhatsApp" req><input id="sa-email" class="input" type="text" autocomplete="username" value=${f.email} onInput=${set("email")} placeholder="nom@exemple.com ou 07 00 00 00 00" /><//>`}
        ${m !== "forgot" && html`<${Field} label="Mot de passe" req hint=${m === "signup" ? "8 caractères minimum" : ""}><input id="sa-pw" class="input" type="password" autocomplete=${m === "signup" ? "new-password" : "current-password"} value=${f.pw} onInput=${set("pw")} /><//>`}`}
      ${err && html`<span class="err-msg">${err}</span>`}
      ${asked ? html`<div class="demo-note" style="background:var(--ok-soft);color:var(--ok);line-height:1.5"><b>Demande envoyée.</b> L'administrateur de Joyau va vous envoyer un mot de passe provisoire sur votre WhatsApp. Vous pourrez ensuite vous connecter avec votre numéro.</div>`
        : sent ? html`<div class="demo-note" style="background:var(--ok-soft);color:var(--ok);line-height:1.5"><b>E-mail envoyé.</b> Ouvrez le lien reçu (pensez aux courriers indésirables) pour choisir votre nouveau mot de passe.</div>`
        : html`<${Busy} on=${busy} type="submit" cls="btn btn-j btn-block" style="height:54px">${m === "signup" ? "Créer mon compte vendeur" : m === "login" ? "Se connecter" : m === "forgot" ? "Envoyer" : "Continuer"}<//>`}
      ${m === "forgot" && html`<button type="button" class="link" style="align-self:center" onClick=${() => { setM("login"); setSent(false); setAsked(false); setErr(""); }}>← Retour à la connexion</button>`}
      ${m === "signup" && html`<p class="small muted center">Déjà un compte ? <button type="button" class="link" onClick=${() => { setM("login"); setErr(""); }}>Se connecter</button></p>`}
      ${m === "login" && html`<p class="small muted center">Pas encore de compte ? <button type="button" class="link" onClick=${() => { setM("signup"); setErr(""); }}>Créer mon compte vendeur</button></p>`}
      ${m === "login" && html`<button type="button" class="link" style="align-self:center" onClick=${() => { setM("forgot"); setErr(""); }}>Mot de passe oublié ?</button>`}
      ${!JOYAU_MODE && m !== "profile" && m !== "forgot" && html`<p class="tiny muted center" style="line-height:1.5">Membre d'une église ? Vous pouvez aussi <button type="button" class="link" style="font-size:inherit" onClick=${() => { if (JOYAU_MODE) { goFC("signup"); return; } UI.stack = []; S.guest = false; UI.start = "signup"; rerender(); }}>rejoindre Force Chrétienne</button> pour obtenir le badge Membre vérifié.</p>`}
    </form></div>`;
}

/* Signaler une annonce ou une boutique */
function ReportSheet({ product_id, shop_id, name }) {
  const REASONS = ["Arnaque ou fraude", "Produit interdit ou dangereux", "Contenu choquant", "Fausses informations", "Autre"];
  const [r, setR] = useState(""); const [t, setT] = useState(""); const [busy, setBusy] = useState(false); const [err, setErr] = useState("");
  const send = async () => {
    if (!r) { setErr("Choisissez un motif."); return; }
    if (r === "Autre" && t.trim().length < 3) { setErr("Précisez le problème en quelques mots."); return; }
    setBusy(true);
    try { await q(sb.from("reports").insert({ product_id: product_id || null, shop_id: shop_id || null, reporter: S.me ? uid() : null, reason: (r + (t.trim() ? " : " + t.trim() : "")).slice(0, 500) })); UI.sheet = null; toast("Merci : l'administrateur va examiner ce signalement."); }
    catch (x) { setErr(errText(x)); }
    setBusy(false);
  };
  return html`<${Sheet}><div class="col j-scope" style="gap:12px">
    <h2 style="font-size:19px">Signaler ${product_id ? "cette annonce" : "cette boutique"}</h2>
    <p class="small muted" style="margin-top:-6px">« ${name} » · Votre signalement est anonyme pour le vendeur.</p>
    <div class="row" style="flex-wrap:wrap;gap:8px">${REASONS.map(x => html`<button key=${x} class=${"opt" + (x === r ? " on" : "")} onClick=${() => { setR(x); setErr(""); }}>${x}</button>`)}</div>
    <textarea id="rp-text" class="input" style="min-height:80px" maxlength="400" value=${t} onInput=${e => setT(e.target.value)} placeholder="Précisions (facultatif)"></textarea>
    ${err && html`<span class="err-msg">${err}</span>`}
    <${Busy} on=${busy} cls="btn btn-block" style="background:#D62839;color:#fff" onClick=${send}>Envoyer le signalement<//>
    <button class="btn btn-ghost btn-block" onClick=${closeSheet}>Annuler</button>
  </div><//>`;
}

function Slider({ slides, sponso }) {
  const [i, setI] = useState(0);
  const [dx, setDx] = useState(0);
  const [tick, setTick] = useState(0);
  const drag = useRef(null);
  const moved = useRef(false);
  const n = slides.length;
  // Défilement automatique toutes les 3 secondes (le minuteur repart après chaque changement ou glissement)
  useEffect(() => {
    const t = setTimeout(() => { if (drag.current) setTick(x => x + 1); else setI(x => (x + 1) % n); }, 3000);
    return () => clearTimeout(t);
  }, [i, tick]);
  // Glisser du doigt (ou de la souris) pour changer de diapositive
  const down = e => { if (e.pointerType === "mouse" && e.button !== 0) return; drag.current = { x: e.clientX, y: e.clientY, w: e.currentTarget.offsetWidth, axis: null }; moved.current = false; };
  const move = e => {
    const d = drag.current; if (!d) return;
    const mx = e.clientX - d.x, my = e.clientY - d.y;
    if (!d.axis && (Math.abs(mx) > 6 || Math.abs(my) > 6)) { d.axis = Math.abs(mx) > Math.abs(my) ? "x" : "y"; if (d.axis === "x") { moved.current = true; try { e.currentTarget.setPointerCapture(e.pointerId); } catch (x) {} } }
    if (d.axis === "x") { const edge = (i === 0 && mx > 0) || (i === n - 1 && mx < 0); setDx(edge ? mx * 0.35 : mx); }
  };
  const up = () => {
    const d = drag.current; drag.current = null; if (!d) return;
    if (d.axis === "x") { const lim = Math.min(80, d.w * 0.18); if (dx < -lim) setI(x => Math.min(n - 1, x + 1)); else if (dx > lim) setI(x => Math.max(0, x - 1)); else setTick(x => x + 1); }
    setDx(0);
  };
  const dark = slides[i].fg !== "#fff";
  const dragging = dx !== 0;
  return html`<div class="slider" style="touch-action:pan-y;user-select:none;-webkit-user-select:none" onPointerDown=${down} onPointerMove=${move} onPointerUp=${up} onPointerCancel=${up} onPointerLeave=${e => { if (drag.current && e.pointerType === "mouse") up(); }} onClickCapture=${e => { if (moved.current) { e.preventDefault(); e.stopPropagation(); moved.current = false; } }} onDragStart=${e => e.preventDefault()}>
    <div class="track" style=${"transform:translateX(calc(-" + i * 100 + "% + " + dx + "px))" + (dragging ? ";transition:none" : "")}>
      ${slides.map((x, k) => html`<div key=${k} class=${"slide" + (x.full ? " full" : "")} style=${"background:" + x.bg + ";color:" + x.fg + (x.full ? ";--g1:" + x.bg + "73;--g2:" + x.bg + "26;--g3:" + x.bg + "00" : "")} aria-hidden=${k !== i}>
        ${x.full ? html`<img class="bg" src=${x.src} alt="" style=${"object-position:" + x.pos} /><span class="shade"></span>` : html`<span class="deco1" style=${"background:" + x.d1}></span><span class="deco2" style=${"border:2px solid " + x.d2}></span>`}
        <div class="txt"><span class="tag" style=${"background:" + x.tagBg + ";color:" + x.tagFg}>${x.tag}</span><h3>${x.title}</h3><span style=${"font-size:13px;line-height:1.4;color:" + x.sub}>${x.text}</span>
          ${x.go && html`<button class="go" tabindex=${k === i ? 0 : -1} style=${"background:" + x.goBg + ";color:" + x.goFg} onClick=${() => runAct(x.act)}>${x.go} →</button>`}</div>
        ${!x.full && html`<div class="art"><span class="tile" style=${"transform:rotate(" + (k % 2 ? 5 : -6) + "deg)"}><img src=${x.src || IMG[x.img]} alt="" /></span></div>`}
      </div>`)}
    </div>
    ${sponso && html`<span class="sponso">SPONSORISÉ</span>`}
    ${isDesk() && n > 1 && html`<button class="sl-arrow l" aria-label="Diapositive précédente" onClick=${() => setI(x => (x - 1 + n) % n)}><${Icon} n="back" s=${22} /></button><button class="sl-arrow r" aria-label="Diapositive suivante" onClick=${() => setI(x => (x + 1) % n)}><span style="display:inline-flex;transform:scaleX(-1)"><${Icon} n="back" s=${22} /></span></button>`}
    <div class="dots">${slides.map((x, k) => html`<button key=${k} aria-label=${"Diapositive " + (k + 1)} class=${k === i ? "on" : ""} style=${"background:" + (dark ? (k === i ? "#0B1B3F" : "rgba(11,27,63,.3)") : (k === i ? "#fff" : "rgba(255,255,255,.5)"))} onClick=${() => setI(k)}></button>`)}</div>
  </div>`;
}

/* Visuel d'un service (sans photo) : couleurs Joyau, icône et nom du métier */
const SV_COLORS = [["#1D4ED8", "#2563EB", "#FFC93C", "#fff"], ["#D62839", "#E8475A", "#FFC93C", "#fff"], ["#0B1B3F", "#1D4ED8", "#FFC93C", "#fff"], ["#FFC93C", "#FFD96B", "#1D4ED8", "#0B1B3F"]];
function ServiceVisual({ p, big }) {
  const i = Math.max(0, SERVICE_CATS.indexOf(p.cat)); const [bg, ring, tile, fg] = SV_COLORS[i % SV_COLORS.length];
  return html`<span class=${"sv-vis" + (big ? " big" : "")} style=${"background:" + bg + ";color:" + fg}>
    <span class="ring" style=${"border-color:" + ring}></span>
    <span class="tile" style=${"background:" + tile}><${Icon} n="wrench" s=${big ? 54 : 30} c=${tile === "#FFC93C" ? "#0B1B3F" : "#fff"} /></span>
    <b>${p.cat}</b>
  </span>`;
}
/* Bannières de la page d'accueil (principale et publicitaire) : gérées par l'administrateur */
const THEMES = {
  nuit: { n: "Bleu nuit", bg: "#0B1B3F", fg: "#fff", sub: "#C7D4F0", d1: "#1D4ED8", d2: "#3B82F6", tagBg: "#1D4ED8", tagFg: "#fff", goBg: "#fff", goFg: "#0B1B3F" },
  rouge: { n: "Rouge", bg: "#D62839", fg: "#fff", sub: "#FFE4E7", d1: "#E8475A", d2: "#FFC93C", tagBg: "#FFC93C", tagFg: "#0B1B3F", goBg: "#0B1B3F", goFg: "#fff" },
  rouge2: { n: "Rouge et jaune", bg: "#D62839", fg: "#fff", sub: "#FFE4E7", d1: "#E8475A", d2: "#FFC93C", tagBg: "#FFC93C", tagFg: "#0B1B3F", goBg: "#FFC93C", goFg: "#0B1B3F" },
  roi: { n: "Bleu roi", bg: "#1D4ED8", fg: "#fff", sub: "#DCE7FF", d1: "#2563EB", d2: "#60A5FA", tagBg: "#FFC93C", tagFg: "#0B1B3F", goBg: "#fff", goFg: "#1D4ED8" },
  jaune: { n: "Jaune", bg: "#FFC93C", fg: "#0B1B3F", sub: "#4A3A10", d1: "#FFD96B", d2: "#D62839", tagBg: "#D62839", tagFg: "#fff", goBg: "#0B1B3F", goFg: "#fff" },
  clair: { n: "Bleu clair", bg: "#EAF1FF", fg: "#0B1B3F", sub: "#33405C", d1: "#DBE6FF", d2: "#1D4ED8", tagBg: "#1D4ED8", tagFg: "#fff", goBg: "#1D4ED8", goFg: "#fff" }
};
const fetchBanners = () => q(sb.from("banners").select("*").order("position").order("created_at"));
function bannerSlide(b) {
  const act = b.action_type === "product" ? { product: b.action_value } : b.action_type === "shop" ? { shop: true } : b.action_type === "cat" ? { cat: b.action_value || "Tout" } : {};
  return Object.assign({}, THEMES[b.theme] || THEMES.nuit, { tag: b.tag, title: b.title, text: b.text, src: b.image_url, img: "sac", go: b.action_type === "none" ? "" : (b.btn_label || "Voir"), act, full: b.layout !== "cadre" && !!b.image_url, pos: b.focus || "center" });
}
function liveBanners(rows, slot) { const today = new Date().toISOString().slice(0, 10); return (rows || []).filter(b => b.slot === slot && b.active && (!b.ends_at || b.ends_at >= today)); }
function HomeBanner({ slot, fallback, sponso }) {
  const bd = useData("banners", fetchBanners);
  if (bd.loading && !bd.data) return html`<div class="slider" style="min-height:230px;background:var(--j-soft)"></div>`;
  const live = liveBanners(bd.data, slot);
  const slides = bd.error || !bd.data ? fallback : live.map(bannerSlide);
  if (!slides.length) return null;
  return html`<${Slider} key=${slot + slides.length + slides.map(x => x.title).join("")} slides=${slides} sponso=${sponso} />`;
}

/* Bannières « Le top des ventes » et « Recommandé pour vous » : 5 articles choisis par l'administrateur */
const FEAT_SEL = "id,slot,position,ends_at,product_id,products(" + "id,name,price,photo_url,kind,price_mode,cat,specs,stock,status,shops(name,city))";
const fetchFeatured = () => q(sb.from("featured").select(FEAT_SEL).order("position").order("created_at"));
const FEAT_COLORS = [["#0B1B3F", "#fff", "#C7D4F0", "#1D4ED8", "#3B82F6", "#FFC93C", "#0B1B3F", "#fff", "#0B1B3F"], ["#D62839", "#fff", "#FFE4E7", "#E8475A", "#FFC93C", "#FFC93C", "#0B1B3F", "#0B1B3F", "#fff"], ["#1D4ED8", "#fff", "#DCE7FF", "#2563EB", "#FFC93C", "#FFC93C", "#0B1B3F", "#fff", "#1D4ED8"], ["#FFC93C", "#0B1B3F", "#4A3A10", "#FFD96B", "#1D4ED8", "#0B1B3F", "#fff", "#1D4ED8", "#fff"], ["#EAF1FF", "#0B1B3F", "#33405C", "#DBE6FF", "#1D4ED8", "#1D4ED8", "#fff", "#0B1B3F", "#fff"]];
function featLive(rows, slot) {
  const today = new Date().toISOString().slice(0, 10);
  return (rows || []).filter(r => r.slot === slot && r.products && r.products.status === "online" && r.products.stock !== 0 && (!r.ends_at || r.ends_at >= today)).slice(0, 5);
}
function FeatSlider({ slot, title }) {
  const fd = useData("featured", fetchFeatured);
  const pr = useData("products", fetchProducts);
  let items = featLive(fd.data, slot);
  /* Sans article choisi par l'administrateur : les annonces les plus récentes, sinon une invitation aux vendeurs */
  if (!items.length) items = (pr.data || []).filter(p => p.photo_url && p.stock !== 0).slice(slot === "top" ? 0 : 5, slot === "top" ? 5 : 10).map(p => ({ products: p }));
  if (!items.length && slot === "reco") items = (pr.data || []).filter(p => p.photo_url && p.stock !== 0).slice(0, 5).map(p => ({ products: p }));
  const tag = slot === "top" ? "LE TOP DES VENTES" : "RECOMMANDÉ POUR VOUS";
  if (!items.length) {
    const promo = [{ tag, title: slot === "top" ? "Votre article dans le Top des ventes." : "Votre article recommandé à tous les clients.", text: "Cette place est à vous : contactez Joyau pour y figurer.", img: "sac", src: slot === "top" ? IMG.sac : IMG.parfum, bg: slot === "top" ? "#0B1B3F" : "#1D4ED8", fg: "#fff", sub: "#C7D4F0", d1: "#2563EB", d2: "#FFC93C", tagBg: "#FFC93C", tagFg: "#0B1B3F", goBg: "#FFC93C", goFg: "#0B1B3F", go: "Ouvrir ma boutique", act: { shop: true } }];
    return html`<div class="feat"><div class="section-title"><h2>${title}</h2></div><${Slider} key=${slot + "promo"} slides=${promo} /></div>`;
  }
  const slides = items.map((r, k) => { const p = r.products, c = FEAT_COLORS[k % FEAT_COLORS.length], sh = p.shops || {};
    return { tag, title: p.name, text: priceLabel(p) + (sh.name ? " · " + sh.name : ""), src: p.photo_url || "", img: "sac", bg: c[0], fg: c[1], sub: c[2], d1: c[3], d2: c[4], tagBg: c[5], tagFg: c[6], goBg: c[7], goFg: c[8], go: "Voir l'article", act: { product: p.id } }; });
  return html`<div class="feat"><div class="section-title"><h2>${title}</h2></div><${Slider} key=${slot + items.length} slides=${slides} /></div>`;
}
function ProductCard({ p }) {
  const fav = getFavs().includes(p.id);
  const shop = p.shops || {};
  return html`<div style="position:relative">
    <button class="pcard" style="width:100%" onClick=${() => push("product", { id: p.id })}>
      <span class="ph">${p.photo_url ? html`<img class="photo" src=${p.photo_url} alt=${p.name} loading="lazy" />` : html`<${ServiceVisual} p=${p} />`}${p.photo_url && html`<span class="cat">${p.cat === "Services" ? "Service" : p.cat}</span>`}${p.stock === 0 && stockInfo(p) && html`<span class="out-tag">${stockInfo(p).txt}</span>`}</span>
      <span class="nm">${p.name}</span>${p.kind !== "service" && specLine(p) && html`<span class="sp">${specLine(p)}</span>`}<span class="sl">${shop.name || ""}${isImmo(p) ? ((p.specs || {}).commune ? " · " + p.specs.commune : shop.city ? " · " + shop.city : "") : p.kind === "service" ? (p.zone || shop.zone ? " · " + (p.zone || shop.zone) : "") : shop.city ? " · " + shop.city : ""}</span><span class="pr">${priceLabel(p)}</span>
    </button>
    <button class="fav" aria-label=${fav ? "Retirer des favoris" : "Ajouter aux favoris"} aria-pressed=${fav} onClick=${() => toggleFav(p.id)}><${Icon} n="heart" s=${17} c=${fav ? "#D62839" : "#0B1B3F"} fill=${fav ? "#D62839" : "none"} /></button>
  </div>`;
}

async function installJoyau() {
  if (typeof INSTALL_EVT !== "undefined" && INSTALL_EVT) { INSTALL_EVT.prompt(); try { await INSTALL_EVT.userChoice; } catch (e) {} INSTALL_EVT = null; rerender(); return; }
  openSheet("installJoyau");
}
function InstallJoyauSheet() {
  const ios = isIOS();
  return html`<${Sheet}><div class="col j-scope" style="gap:14px">
    <span class="row"><span class="j-logo"><span class="sq" style="width:54px;height:54px;border-radius:16px"><${Bag} s=${38} /></span></span><span><h2 style="font-size:19px">Installer Joyau</h2><span class="small" style="color:var(--j-muted)">Une icône sur votre écran d'accueil, comme une application.</span></span></span>
    ${ios ? html`<div class="col" style="gap:10px;line-height:1.5"><span>1. Dans <b>Safari</b>, touchez <b>Partager</b> (le carré avec une flèche vers le haut).</span><span>2. Choisissez <b>Sur l'écran d'accueil</b>.</span><span>3. Touchez <b>Ajouter</b> : l'icône Joyau apparaît.</span></div>`
      : html`<div class="col" style="gap:10px;line-height:1.5"><span>1. Ouvrez le menu <b>⋮</b> de Chrome, en haut à droite.</span><span>2. Touchez <b>Installer l'application</b> ou <b>Ajouter à l'écran d'accueil</b>.</span><span>3. Confirmez : l'icône Joyau apparaît.</span></div>`}
    <button class="btn btn-j btn-block" onClick=${closeSheet}>J'ai compris</button>
  </div><//>`;
}
/* Logo Joyau (haut et bas de page) : retour à l'accueil Joyau */
function joyauHome() { UI.jcat = "Tout"; UI.jq = ""; UI.jf = {}; UI.stack = []; UI.sheet = null; if (!JOYAU_MODE) UI.tab = "joyau"; rerender(); try { window.scrollTo({ top: 0, behavior: "smooth" }); } catch (e) { window.scrollTo(0, 0); } }
function JoyauTop({ hasShop }) {
  const n = getFavs().length;
  return html`<div class="j-top">
    <div class="row">
      ${!JOYAU_MODE && isMember() && html`<button class="icon-btn" style="background:var(--j-soft)" aria-label="Retour à Force Chrétienne" onClick=${() => go("home")}><${Shield} s=${26} /></button>`}
      <span class="grow"><button class="j-home" aria-label="Accueil Joyau" onClick=${joyauHome}><${JoyauLogo} slogan=${JOYAU_MODE || !isMember()} /></button></span>
      ${JOYAU_MODE && !isStandalone() && html`<button class="icon-btn" style="background:#FFF7DD" aria-label="Installer Joyau sur l'écran d'accueil" onClick=${installJoyau}><${Icon} n="download" s=${20} c="#1F3FC4" /></button>`}
      <button class="icon-btn" style="background:var(--j-soft)" aria-label=${"Mes favoris" + (n ? ", " + n : "")} onClick=${() => push("favs")}><${Icon} n="heart" s=${20} c="#0B1B3F" />${n ? html`<span class="badge">${n}</span>` : ""}</button>
      <button class="btn btn-sm" style="background:#D62839;color:#fff;padding:0 12px" onClick=${openShop}><${Icon} n="store" s=${17} />${hasShop ? "Mon espace" : "Vendre"}</button>
    </div>
    <div class="search"><${Icon} n="search" s=${19} c="#55607A" /><input id="j-q" class="input" style="background:var(--j-soft)" value=${UI.jq || ""} onInput=${e => { UI.jq = e.target.value; if (UI.jq) armBack(); rerender(); }} placeholder="Rechercher un produit, un service, un bien…" /></div>
  </div>`;
}

function JoyauTab() {
  const cat = UI.jcat || "Tout";
  const qq = (UI.jq || "").toLowerCase().trim();
  const prods = useData("products", fetchProducts);
  const myShops = useData("my-shops", fetchMyShops);
  const all = prods.data || [];
  const online = all.filter(p => p.kind !== "service" && !isImmo(p));
  const immos = all.filter(isImmo);
  const servs = all.filter(p => p.kind === "service");
  const match = p => !qq || [p.name, p.cat, p.description, p.zone, p.shops && p.shops.name, p.shops && p.shops.city, p.shops && p.shops.metier].concat(Object.values(p.specs || {})).join(" ").toLowerCase().includes(qq);
  const inCat = (qq && cat === "Tout" ? all : online).filter(p => (cat === "Tout" || p.cat === cat) && match(p));
  const filtering = cat !== "Tout" && cat !== "Services" && cat !== "Immobilier";
  const list = filtering ? applyFilters(inCat, cat, UI.jf || {}) : inCat;
  const setCat = c => { UI.jcat = c; UI.jf = {}; UI.jmg = "Tout"; UI.jmt = "Tout"; if (c !== "Tout") armBack(); rerender(); };
  const searching = qq || cat !== "Tout";
  const shopsMap = {};
  online.forEach(p => { if (p.shops) { const s = shopsMap[p.shops.id] || (shopsMap[p.shops.id] = { shop: p.shops, items: [] }); if (s.items.length < 2) s.items.push(p); } });
  const shops = Object.values(shopsMap).slice(0, 10);
  const catIcon = c => c === "Immobilier" ? html`<${Icon} n="building" s=${16} />` : c === "Services" ? html`<${Icon} n="wrench" s=${16} />` : "";
  return html`<div class="j-scope" style="padding-bottom:120px">
    <${JoyauTop} hasShop=${(myShops.data || []).length > 0} />
    <div class="j-body" style="padding:12px 16px 0">
      <div class="chips">${CATS.map(c => html`<button key=${c} class=${"chip" + (c === cat ? " on" : "")} onClick=${() => setCat(c)}>${catIcon(c)}${c === "Services" ? "Prestations de services" : c}</button>`)}</div>
      ${!searching && html`
        <${HomeBanner} slot="hero" fallback=${HERO} />
        ${!S.session && !JOYAU_MODE && html`<div class="row" style="margin-top:12px;padding:12px 14px;border-radius:16px;background:#FFF7DD"><${Shield} s=${30} /><span class="grow small" style="line-height:1.45"><b>Vous êtes membre d'une église ?</b> Rejoignez Force Chrétienne pour réseauter et obtenir le badge Membre vérifié.</span><button class="btn btn-sm" style="background:#0B1B3F;color:#fff" onClick=${() => { if (JOYAU_MODE) { goFC("signup"); return; } S.guest = false; UI.start = "signup"; rerender(); }}>Rejoindre</button></div>`}
        <div class="section-title"><h2>Explorer les univers</h2></div>
        <div class="bento bento-full">
          ${[["Gastronomie", "Gastronomie", "Plats, jus, pâtisseries", "#D62839", IMG.attieke], ["Immobilier", "Immobilier", "Maisons, hôtels, résidences et terrains", "#0B1B3F", IMG.hotel], ["Services", "Prestations de services", "Menuiserie, plomberie, faniko…", "#B7791F", IMG.outils], ["Mode", "Mode", "Wax, sacs, baskets", "#1D4ED8", IMG.robe]].map(([k, t, sub, c, im]) => html`<button key=${k} style=${"background:" + c + ";color:#fff;--o1:" + c + "99;--o2:" + c + "00;--o3:" + c + "D9"} onClick=${() => setCat(k)}><img src=${im} alt="" /><strong>${t}</strong><span class="s">${sub}</span></button>`)}
        </div>
        <${FeatSlider} slot="top" title="Le top des ventes" />`}
      ${cat === "Immobilier" ? html`<${ImmoPane} items=${immos.filter(match)} loading=${prods.loading && !prods.data} />` : cat === "Mode" ? html`<${ModePane} items=${inCat} loading=${prods.loading && !prods.data} />` : cat === "Services" ? html`<${ServicesPane} servs=${servs.filter(match)} loading=${prods.loading && !prods.data} />` : html`
      <div id="j-annonces" class="section-title" style="scroll-margin-top:130px"><h2>${searching ? (cat !== "Tout" ? (cat === "Services" ? "Prestations de services" : cat) : "Résultats") : "Dernières annonces"}</h2><span class="small" style="color:var(--j-muted)">${list.length} annonce${list.length > 1 ? "s" : ""}</span></div>
      ${searching && html`<button class="link" style="margin:-6px 0 12px" onClick=${() => { UI.jcat = "Tout"; UI.jq = ""; UI.jf = {}; rerender(); }}>← Revenir à l'accueil Joyau</button>`}
      ${filtering && inCat.length > 0 && html`<${FilterBar} cat=${cat} items=${inCat} />`}
      ${prods.loading && !prods.data && html`<${Loading} />`}
      <div class="pgrid">${list.map(p => html`<${ProductCard} key=${p.id} p=${p} />`)}</div>
      ${!prods.loading && !list.length && html`<${Empty} icon="store" title=${online.length ? "Aucune annonce trouvée" : "Les premières boutiques ouvrent bientôt"} text=${online.length ? "Essayez un autre mot ou une autre catégorie." : "Ouvrez votre boutique gratuitement et soyez parmi les premiers vendeurs."}>${!online.length && html`<button class="btn btn-j btn-sm" onClick=${openShop}>Ouvrir ma boutique</button>`}<//>`}
      ${!searching && html`<div style="margin-top:26px"><${HomeBanner} slot="promo" fallback=${ADS1} sponso /></div>`}
      ${!searching && immos.length > 0 && html`<div class="section-title"><h2>Immobilier</h2><button class="link" onClick=${() => setCat("Immobilier")}>Voir tout</button></div>
        <div class="pgrid">${immos.slice(0, isDesk() ? 5 : 4).map(p => html`<${ProductCard} key=${p.id} p=${p} />`)}</div>`}
      ${!searching && servs.length > 0 && html`<div class="section-title"><h2>Prestations de services</h2><button class="link" onClick=${() => setCat("Services")}>Voir tout</button></div>
        <div class="pgrid">${servs.slice(0, isDesk() ? 5 : 4).map(p => html`<${ProductCard} key=${p.id} p=${p} />`)}</div>`}`}
      ${!searching && html`
        <${FeatSlider} slot="reco" title="Recommandé pour vous" />
        <div class="section-title"><h2>Acheter en 3 gestes</h2></div>
        <div class="steps">
          <div class="step" style="border-left:4px solid #D62839"><b class="n" style="color:#D62839">01</b><span><b>Trouvez</b><br /><span class="small" style="color:var(--j-muted)">Cherchez ou parcourez les univers, de la mode à la gastronomie.</span></span></div>
          <div class="step" style="border-left:4px solid #FFC93C"><b class="n" style="color:#C99A12">02</b><span><b>Choisissez</b><br /><span class="small" style="color:var(--j-muted)">Couleur, taille, quantité : votre commande est précise.</span></span></div>
          <div class="step" style="border-left:4px solid #1D4ED8"><b class="n" style="color:#1D4ED8">03</b><span><b>Commandez sur WhatsApp</b><br /><span class="small" style="color:var(--j-muted)">Le message part tout prêt chez le vendeur. Paiement et livraison se règlent avec lui.</span></span></div>
        </div>
        ${shops.length > 0 && html`<div class="section-title"><h2>Boutiques</h2></div>
        <div class="hscroll">${shops.map((s, k) => html`<button key=${s.shop.id} class="card col" style="width:210px;flex:none;text-align:left;background:var(--j-soft);border:0;gap:10px" onClick=${() => push("seller", { id: s.shop.id })}>
          <span class="row"><span class="logo-sq" style=${"width:42px;height:42px;background:" + ["#1D4ED8", "#D62839", "#0B1B3F", "#1F3FC4", "#2563EB"][k % 5]}>${initials(s.shop.name)}</span><span class="grow" style="min-width:0"><b style="display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${s.shop.name}</b><span class="tiny" style="color:var(--j-muted)">${s.shop.city}</span></span></span>
          <span class="row" style="gap:6px">${s.items.map(it => html`<span key=${it.id} style="flex:1;height:64px;border-radius:12px;background:#fff;overflow:hidden">${it.photo_url ? html`<img src=${it.photo_url} alt="" style="width:100%;height:100%;object-fit:cover" loading="lazy" />` : html`<${ServiceVisual} p=${it} />`}</span>`)}</span>
        </button>`)}</div>`}
        <div style="margin-top:26px;background:#1D4ED8;color:#fff;border-radius:24px;padding:24px 20px;position:relative;overflow:hidden" class="col j-cta">
          <span style="position:absolute;right:-60px;top:-90px;width:220px;height:220px;border-radius:999px;border:36px solid #2563EB"></span>
          <h2 style="position:relative;font-size:25px;line-height:1.05">Vous vendez ou proposez un service ?<br />Joyau vous amène les clients.</h2>
          <p style="position:relative;color:#DCE7FF;font-size:14px;line-height:1.5">Boutique gratuite et sans commission, ouverte à tous. Les commandes arrivent sur votre WhatsApp.</p>
          <button class="btn btn-jy" style="position:relative;align-self:flex-start" onClick=${openShop}>${(myShops.data || []).length ? "Gérer mon espace" : "Commencer gratuitement"}</button>
        </div>`}
    </div>
    ${isDesk() && html`<${JoyauFooter} />`}
  </div>`;
}

function Product({ id }) {
  const pr = useData("product:" + id, () => q(sb.from("products").select(PROD_SEL).eq("id", id).maybeSingle()));
  if (pr.data && pr.data.kind === "service") return html`<${ServiceView} p=${pr.data} />`;
  const all = useData("products", fetchProducts);
  const [o, setO] = useState(0); const [s, setS] = useState(0); const [n, setN] = useState(1); const [ph, setPh] = useState(0); const [visite, setVisite] = useState("");
  const [arr, setArr] = useState(""); const [dep, setDep] = useState(""); const [pers, setPers] = useState("2"); const [veut, setVeut] = useState("Visiter le terrain et recevoir les documents");
  useEffect(() => { sb.rpc("product_view", { p_id: id }).then(() => {}, () => {}); }, [id]);
  const p = pr.data;
  if (pr.loading && !p) return html`<div class="overlay j-scope"><${OvHead} title="Joyau" /><${Loading} /></div>`;
  if (!p) return html`<div class="overlay j-scope"><${OvHead} title="Joyau" /><${Empty} icon="store" title="Cette annonce n'est plus disponible" /></div>`;
  const shop = p.shops || {};
  const fav = getFavs().includes(p.id);
  const opts = p.opts || [], sizes = p.sizes || [];
  const others = (all.data || []).filter(x => x.shop_id === p.shop_id && x.id !== p.id).slice(0, 4);
  const C = catSpec(p.cat), act = C.act, rows = specRows(p), st = stockInfo(p);
  const pics = [p.photo_url].concat(p.photos || []).filter(Boolean);
  const maxN = p.stock > 0 ? p.stock : 99;
  const lines = act === "visite" ? ["Bonjour " + shop.name + ", je suis intéressé(e) par votre annonce sur Joyau :", "", "• Bien : " + p.name, "• Prix : " + priceLabel(p)]
    : act === "contact" ? ["Bonjour " + shop.name + ", votre annonce sur Joyau m'intéresse :", "", "• Véhicule : " + p.name, "• Prix : " + priceLabel(p)]
    : act === "resa" ? ["Bonjour " + shop.name + ", je souhaite réserver via Joyau :", "", "• " + (p.cat === "Hôtels" ? "Hôtel" : "Résidence") + " : " + p.name, "• Prix : " + priceLabel(p)]
    : act === "terrain" ? ["Bonjour " + shop.name + ", votre terrain sur Joyau m'intéresse :", "", "• Terrain : " + p.name, "• Prix : " + priceLabel(p)]
    : ["Bonjour " + shop.name + ", je souhaite commander via Joyau :", "", "• Produit : " + p.name];
  if (act === "resa") rows.filter(([l]) => ["Classement", "Chambres", "Capacité", "Commune", "Quartier"].includes(l)).forEach(([l, v]) => lines.push("• " + l + " : " + v));
  else if (act) rows.forEach(([l, v]) => lines.push("• " + l + " : " + v));
  else rows.filter(([l]) => ["Marque", "Modèle", "Stockage", "Mémoire vive (RAM)", "État", "Portion"].includes(l)).forEach(([l, v]) => lines.push("• " + l + " : " + v));
  if (opts.length) lines.push("• " + (p.opt_label || "Option") + " : " + opts[o]);
  if (sizes.length) lines.push("• " + (p.size_label || "Taille") + " : " + sizes[s]);
  if (act === "visite") lines.push(visite.trim() ? "• Visite souhaitée : " + visite.trim() : "", "", "Est-il possible d'organiser une visite ? Merci.");
  else if (act === "contact") lines.push("", "Est-il toujours disponible ? Peut-on se rencontrer pour le voir ? Merci.");
  else if (act === "resa") lines.push("• Arrivée : " + (arr ? arr.split("-").reverse().join("/") : "à préciser"), "• Départ : " + (dep ? dep.split("-").reverse().join("/") : "à préciser"), "• Nombre de personnes : " + (pers || "à préciser"), "", "Merci de me confirmer la disponibilité et le prix total.");
  else if (act === "terrain") lines.push("• Je souhaite : " + veut, visite.trim() ? "• Visite souhaitée : " + visite.trim() : "", "", "Merci de me recontacter.");
  else lines.push("• Quantité : " + n, "• Prix unitaire : " + fmt(p.price), "• Total : " + fmt(p.price * n), "", "Merci de me confirmer la disponibilité, le paiement et la livraison.");
  const msg = lines.filter((x, i, a) => !(x === "" && a[i - 1] === "")).join("\n");
  const btn = act === "resa" ? "Demander une réservation sur WhatsApp" : act === "terrain" ? "Demander une visite ou les documents" : act === "visite" ? "Demander une visite sur WhatsApp" : act === "contact" ? "Contacter le vendeur sur WhatsApp" : "Commander sur WhatsApp";
  const go = () => { sb.rpc("product_click", { p_id: p.id }).then(() => {}, () => {}); openSheet("wa", { msg, num: waNumber(shop.whatsapp), seller: shop.name, title: act === "visite" ? "Votre demande de visite est prête" : act === "resa" ? "Votre demande de réservation est prête" : act === "terrain" ? "Votre demande est prête" : act === "contact" ? "Votre message est prêt" : "" }); };
  return html`<div class="overlay j-scope wide">
    <${OvHead} title=${shop.name || "Joyau"} right=${html`<button class="icon-btn" style="background:var(--j-soft)" aria-label="Partager ce produit" onClick=${() => shareLink(p.name, p.name + " à " + priceLabel(p) + " sur Joyau", pLink(p))}><${Icon} n="share" s=${19} c="#0B1B3F" /></button><button class="icon-btn" style="background:var(--j-soft)" aria-label=${fav ? "Retirer des favoris" : "Ajouter aux favoris"} onClick=${() => toggleFav(p.id)}><${Icon} n="heart" s=${20} c=${fav ? "#D62839" : "#0B1B3F"} fill=${fav ? "#D62839" : "none"} /></button>`} />
    <div class="prod-grid"><div class="prod-ph-wrap"><div class="prod-ph" style="aspect-ratio:1/1;max-height:420px;width:100%;background:var(--j-soft);overflow:hidden;position:relative"><img src=${pics[ph] || p.photo_url} alt=${p.name} style="width:100%;height:100%;object-fit:cover;display:block" />${st && st.out && html`<span class="out-tag">${st.txt}</span>`}</div>
      ${pics.length > 1 && html`<div class="sv-gal">${pics.map((u, i) => html`<button key=${i} class=${i === ph ? "on" : ""} aria-label=${"Photo " + (i + 1)} onClick=${() => setPh(i)}><img src=${u} alt="" /></button>`)}</div>`}</div>
    <div class="ov-body col" style="gap:16px">
      ${p.owner === uid() && shop.status && shop.status !== "active" && html`<div class="demo-note" style="background:var(--warn-soft);color:var(--warn)">${shop.status === "pending" ? "Votre boutique est en attente de validation : cette annonce sera visible par les acheteurs dès qu'elle sera validée." : "Votre boutique est suspendue : cette annonce n'est pas visible."}</div>`}
      ${p.status !== "online" && html`<div class="demo-note" style="background:var(--warn-soft);color:var(--warn)">${p.status === "hidden_admin" ? "Annonce masquée par l'administrateur." : "Annonce masquée : seuls vous la voyez."}</div>`}
      <div class="col" style="gap:6px"><span class="row" style="gap:6px;flex-wrap:wrap"><span class="pill pill-j">${p.cat === "Services" ? "Prestation de service" : p.cat}</span>${(p.specs || {}).transaction && html`<span class="pill pill-red">${p.specs.transaction === "Location" ? "À louer" : "À vendre"}</span>`}${(p.specs || {}).etat && html`<span class="pill pill-grey">${p.specs.etat}</span>`}</span><h1 style="font-size:23px;line-height:1.15">${p.name}</h1><b style="font-family:var(--f-head);font-size:26px">${priceLabel(p)}</b>
        ${st && html`<span class=${"stock-tag" + (st.out ? " out" : st.low ? " low" : "")}>${st.txt}</span>`}</div>
      <button class="card row" style="text-align:left;border-color:var(--j-line)" onClick=${() => push("seller", { id: p.shop_id })}><span class="logo-sq" style="background:#1D4ED8">${initials(shop.name)}</span><span class="grow"><b>${shop.name}</b><br /><span class="small" style="color:var(--j-muted)"><${SellerBadge} shop=${shop} /> · ${shop.city}</span></span><${Icon} n="arrow" s=${18} /></button>
      ${rows.length > 0 && html`<div class="specs"><b>Fiche technique</b><dl>${rows.map(([l, v]) => html`<div key=${l}><dt>${l}</dt><dd>${v}</dd></div>`)}</dl></div>`}
      ${p.description && html`<p style="line-height:1.6;color:#33405C;white-space:pre-wrap">${p.description}</p>`}
      ${opts.length > 0 && html`<div class="col" style="gap:8px"><b>${p.opt_label || "Option"} : <span style="font-weight:500">${opts[o]}</span></b><div class="row" style="flex-wrap:wrap;gap:8px">${opts.map((x, k) => html`<button key=${x} class=${"opt" + (k === o ? " on" : "")} onClick=${() => setO(k)}>${x}</button>`)}</div></div>`}
      ${sizes.length > 0 && html`<div class="col" style="gap:8px"><b>${p.size_label || "Taille"} : <span style="font-weight:500">${sizes[s]}</span></b><div class="row" style="flex-wrap:wrap;gap:8px">${sizes.map((x, k) => html`<button key=${x} class=${"opt" + (k === s ? " on" : "")} onClick=${() => setS(k)}>${x}</button>`)}</div></div>`}
      ${act === "resa" && html`<div class="card col" style="gap:12px;border-color:var(--j-line);background:var(--j-soft)"><b style="font-family:var(--f-head);font-size:17px">Votre séjour</b>
        <div class="row" style="gap:10px;align-items:flex-start"><span class="grow"><${Field} label="Arrivée"><input id="rs-arr" class="input" type="date" value=${arr} onInput=${e => setArr(e.target.value)} /><//></span><span class="grow"><${Field} label="Départ"><input id="rs-dep" class="input" type="date" value=${dep} onInput=${e => setDep(e.target.value)} /><//></span></div>
        <${Field} label="Nombre de personnes"><input id="rs-pers" class="input" inputmode="numeric" value=${pers} onInput=${e => setPers(e.target.value.replace(/\D/g, ""))} /><//></div>`}
      ${act === "terrain" && html`<div class="col" style="gap:10px"><b>Vous souhaitez</b><div class="row" style="gap:8px;flex-wrap:wrap">${["Visiter le terrain", "Recevoir les documents", "Visiter le terrain et recevoir les documents"].map(x => html`<button key=${x} class=${"opt" + (veut === x ? " on" : "")} onClick=${() => setVeut(x)}>${x === "Visiter le terrain et recevoir les documents" ? "Les deux" : x}</button>`)}</div>
        ${veut !== "Recevoir les documents" && html`<${Field} label="Quand souhaitez-vous visiter ?"><input id="tr-visite" class="input" value=${visite} onInput=${e => setVisite(e.target.value)} placeholder="Ex. samedi matin" /><//>`}</div>`}
      ${act === "visite" && html`<${Field} label="Quand souhaitez-vous visiter ?"><input id="pv-visite" class="input" value=${visite} onInput=${e => setVisite(e.target.value)} placeholder="Ex. samedi matin" /><//>`}
      ${!act && html`<div class="row" style="justify-content:space-between"><div class="qty"><button aria-label="Diminuer la quantité" onClick=${() => setN(Math.max(1, n - 1))}>−</button><span>${n}</span><button aria-label="Augmenter la quantité" onClick=${() => setN(Math.min(maxN, n + 1))}>+</button></div><span style="text-align:right"><span class="small" style="color:var(--j-muted)">Total</span><br /><b style="font-family:var(--f-head);font-size:24px">${fmt(p.price * n)}</b></span></div>`}
      ${st && st.out ? html`<div class="btn btn-block" style="height:58px;font-size:17px;background:var(--soft);color:var(--muted);cursor:default">${st.txt}</div>`
        : html`<button class="btn btn-j btn-block" style="height:58px;font-size:16.5px;padding:0 12px" onClick=${go}><span style="display:inline-flex;flex:none"><${Icon} n="wa" s=${22} /></span>${btn}</button>`}
      ${telNumber(shop.tel) && html`<a class="btn btn-line btn-block" style="border-color:var(--j-line);color:#0B1B3F;height:50px" href=${"tel:+" + telNumber(shop.tel)}><${Icon} n="phone" s=${19} />Appeler ${shop.name}</a>`}
      <p class="center small" style="color:var(--j-muted);margin-top:-8px">${act === "resa" ? "Réservation, paiement et arrivée à confirmer directement avec l'établissement." : act === "terrain" ? "Visite, documents et paiement à voir directement avec le vendeur." : act === "visite" ? "Visite, paiement et papiers à voir directement avec le vendeur." : act === "contact" ? "Essai, paiement et papiers à voir directement avec le vendeur." : "Paiement et livraison à convenir directement avec le vendeur."}</p>
      <button class="btn btn-line btn-block" style="border-color:var(--j-line);color:#1D4ED8" onClick=${() => shareLink(p.name, p.name + " à " + priceLabel(p) + " sur Joyau", pLink(p))}><${Icon} n="share" s=${18} />Partager cette annonce</button>
      ${others.length > 0 && html`<div><div class="section-title" style="margin-top:8px"><h2 style="font-size:18px">Du même vendeur</h2></div><div class="pgrid">${others.map(x => html`<${ProductCard} key=${x.id} p=${x} />`)}</div></div>`}
      ${p.owner !== uid() && html`<button class="link" style="align-self:center;color:#B91C1C;font-size:13.5px" onClick=${() => openSheet("report", { product_id: p.id, shop_id: p.shop_id, name: p.name })}><${Icon} n="flag" s=${15} c="#B91C1C" />Signaler cette annonce</button>`}
    </div></div>
  </div>`;
}
function WaSheet({ msg, num, seller, title }) {
  const url = "https://wa.me/" + (num || "") + "?text=" + encodeURIComponent(msg);
  return html`<${Sheet}><div class="col j-scope" style="gap:14px">
    <h2 style="font-size:19px">${title || "Votre commande est prête"}</h2>
    <div class="wa-preview"><div class="h"><span class="av" style="width:36px;height:36px;background:#fff;color:#075E54;font-size:13px">${initials(seller)}</span><b>${seller}</b></div><div class="b"><div class="bubble">${msg}</div></div></div>
    <a class="btn btn-wa btn-block" style="height:54px" href=${url} target="_blank" rel="noopener" onClick=${() => setTimeout(closeSheet, 300)}><${Icon} n="wa" s=${22} />Ouvrir WhatsApp et envoyer</a>
    <button class="btn btn-ghost btn-block" onClick=${closeSheet}>${title ? "Modifier ma demande" : "Modifier ma commande"}</button>
  </div><//>`;
}

function Seller({ id }) {
  const shop = useData("shop:" + id, () => q(sb.from("shops").select("*").eq("id", id).maybeSingle()));
  const prods = useData("shop-products:" + id, () => q(sb.from("products").select(PROD_SEL).eq("shop_id", id).eq("status", "online").order("created_at", { ascending: false })));
  const s = shop.data || {};
  const list = prods.data || [];
  return html`<div class="overlay j-scope wide"><${OvHead} title=${s.name || "Boutique"} right=${s.id && html`<button class="icon-btn" style="background:var(--j-soft)" aria-label="Partager la boutique" onClick=${() => shareLink(s.name, "La boutique " + s.name + " sur Joyau", sLink(s))}><${Icon} n="share" s=${19} c="#0B1B3F" /></button>`} />
    <div style="background:#1D4ED8;color:#fff;padding:22px 16px;position:relative;overflow:hidden" class="row">
      <span style="position:absolute;right:-50px;top:-70px;width:180px;height:180px;border-radius:999px;border:30px solid #2563EB"></span>
      <span class="logo-sq" style="position:relative;width:64px;height:64px;font-size:22px;background:#FFC93C;color:#0B1B3F">${initials(s.name)}</span>
      <span class="grow" style="position:relative"><h1 style="font-size:22px">${s.name || "…"}</h1><span class="small" style="color:#DCE7FF">${s.kind === "services" ? (s.metier || "Prestataire") + (s.zone ? " · " + s.zone : "") + " · " + list.length + " service" + (list.length > 1 ? "s" : "") : s.kind === "immobilier" ? "Immobilier · " + (s.city || "") + " · " + list.length + " bien" + (list.length > 1 ? "s" : "") : (s.city || "") + " · " + list.length + " annonce" + (list.length > 1 ? "s" : "")}</span>${s.id && html`<br /><span class="small" style="display:inline-block;margin-top:6px;padding:3px 10px;border-radius:999px;background:${s.verified ? "#FFC93C" : "rgba(255,255,255,.16)"};color:${s.verified ? "#0B1B3F" : "#fff"};font-weight:700"><${SellerBadge} shop=${s} light /></span>`}</span>
    </div>
    <div class="ov-body">
      ${s.description && html`<p style="line-height:1.6;color:#33405C;margin-bottom:16px">${s.description}</p>`}
      ${s.id && s.owner !== uid() && telNumber(s.tel) && html`<a class="btn btn-line btn-block" style="border-color:var(--j-line);color:#0B1B3F;margin-bottom:16px" href=${"tel:+" + telNumber(s.tel)}><${Icon} n="phone" s=${19} />Appeler ${s.kind === "services" ? "le prestataire" : s.kind === "immobilier" ? "l'annonceur" : "la boutique"}</a>`}
      ${s.kind === "services" && (s.experience || s.zone) && html`<div class="row" style="gap:8px;flex-wrap:wrap;margin-bottom:16px">${s.experience && html`<span class="pill pill-j">${s.experience}</span>`}${s.zone && html`<span class="pill pill-j">Intervient à : ${s.zone}</span>`}</div>`}
      ${!JOYAU_MODE && s.owner && isMember() && s.owner !== uid() && html`<button class="btn btn-line btn-block" style="margin-bottom:16px" onClick=${() => push("profile", { id: s.owner })}>Voir le profil du vendeur</button>`}
      <div class="pgrid">${list.map(p => html`<${ProductCard} key=${p.id} p=${p} />`)}</div>
      ${!prods.loading && !list.length && html`<${Empty} icon="store" title="Aucune annonce en ligne" />`}
      ${s.id && s.owner !== uid() && html`<div class="center" style="margin-top:18px"><button class="link" style="color:#B91C1C;font-size:13.5px" onClick=${() => openSheet("report", { shop_id: s.id, name: s.name })}><${Icon} n="flag" s=${15} c="#B91C1C" />Signaler cette boutique</button></div>`}
    </div>
  </div>`;
}
function Favs() {
  const ids = getFavs();
  const prods = useData("favs:" + ids.join(","), () => ids.length ? q(sb.from("products").select(PROD_SEL).in("id", ids)) : Promise.resolve([]));
  const list = prods.data || [];
  return html`<div class="overlay j-scope"><${OvHead} title="Mes favoris" /><div class="ov-body"><div class="pgrid">${list.map(p => html`<${ProductCard} key=${p.id} p=${p} />`)}</div>${!prods.loading && !list.length && html`<${Empty} icon="heart" title="Aucun favori pour l'instant" text="Touchez le cœur d'une annonce pour la retrouver ici." />`}</div></div>`;
}

/* ===== Espace vendeur : boutique (produits) et/ou espace prestataire (services) ===== */
const fetchMyShops = () => uid() ? q(sb.from("shops").select("*").eq("owner", uid()).order("created_at")).then(a => (a || []).map(x => Object.assign({ kind: "boutique" }, x))) : Promise.resolve([]);
const KIND_TXT = {
  boutique: { space: "Ma boutique", title: "Ma boutique Joyau", one: "boutique", the: "Votre boutique", item: "produit", items: "produits", add: "Ajouter un produit", view: "Voir ma boutique comme un acheteur", share: "Partager le lien de ma boutique", clicks: "commandes WhatsApp", empty: "Votre boutique est vide", validated: "validée", pending: "Boutique en attente de validation.", susp: "Boutique suspendue" },
  immobilier: { space: "Immobilier", title: "Mon espace immobilier", one: "espace immobilier", the: "Votre espace immobilier", item: "bien", items: "biens", add: "Ajouter un bien", view: "Voir ma page comme un client", share: "Partager le lien de ma page", clicks: "demandes WhatsApp", empty: "Aucun bien pour l'instant", validated: "validé", pending: "Espace immobilier en attente de validation.", susp: "Espace immobilier suspendu" },
  services: { space: "Mes services", title: "Mon espace prestataire", one: "espace prestataire", the: "Votre espace prestataire", item: "service", items: "services", add: "Ajouter un service", view: "Voir ma page comme un client", share: "Partager le lien de ma page", clicks: "demandes de devis", empty: "Aucun service pour l'instant", validated: "validé", pending: "Espace prestataire en attente de validation.", susp: "Espace prestataire suspendu" }
};
function Shop({ kind }) {
  const shops = useData("my-shops", fetchMyShops);
  const mine = useData("my-products", () => q(sb.from("products").select("*").eq("owner", uid()).order("created_at", { ascending: false })));
  if (shops.loading && !shops.data) return html`<div class="overlay j-scope"><${OvHead} title="Mon espace vendeur" /><${Loading} /></div>`;
  const all = shops.data || [];
  if (!all.length) return html`<${ShopChoice} />`;
  const k = kind && all.some(x => x.kind === kind) ? kind : (UI.shopKind && all.some(x => x.kind === UI.shopKind) ? UI.shopKind : all[0].kind);
  const s = all.find(x => x.kind === k), T = KIND_TXT[k];
  const KINDS = ["boutique", "services", "immobilier"], mineK = KINDS.filter(x => all.some(y => y.kind === x)), missing = KINDS.filter(x => !mineK.includes(x));
  const KC = { boutique: ["#FFC93C", "#1D4ED8", "#fff", "#4A3A10", "store"], services: ["#1D4ED8", "#FFC93C", "#0B1B3F", "#DCE7FF", "wrench"], immobilier: ["#0B1B3F", "#FFC93C", "#0B1B3F", "#C7D4F0", "building"] }[k];
  const OFFER = { boutique: ["Vous vendez aussi des produits ?", "Ouvrez votre boutique : vos clients commandent sur WhatsApp."], services: ["Vous proposez aussi des services ?", "Ouvrez votre espace prestataire : vos clients vous demandent un devis sur WhatsApp."], immobilier: ["Vous avez des biens immobiliers ?", "Maisons à louer ou à vendre, hôtels, résidences meublées, terrains : publiez-les dans votre espace immobilier."] };
  const list = (mine.data || []).filter(p => p.shop_id === s.id);
  const views = list.reduce((a, p) => a + (p.views || 0), 0), clicks = list.reduce((a, p) => a + (p.clicks || 0), 0);
  const toggle = async p => { try { await q(sb.from("products").update({ status: p.status === "online" ? "hidden" : "online" }).eq("id", p.id)); refresh(); } catch (e) { fail(e); } };
  const setK = x => { UI.shopKind = x; rerender(); };
  return html`<div class="overlay j-scope wide">
    <${OvHead} title=${T.title} right=${html`<button class="icon-btn" style="background:var(--j-soft)" aria-label="Modifier" onClick=${() => push("shopEdit", { kind: k })}><${Icon} n="edit" s=${19} /></button>`} />
    ${all.length > 1 && html`<div style="padding:12px 16px 0"><div class="seg">${mineK.map(x => html`<button key=${x} class=${x === k ? "on" : ""} onClick=${() => setK(x)}>${KIND_TXT[x].space}</button>`)}</div></div>`}
    <div style=${"padding:18px 16px;margin-top:" + (all.length > 1 ? "12px" : "0") + ";background:" + KC[0] + (k === "boutique" ? "" : ";color:#fff")} class="row"><span class="logo-sq" style=${"width:58px;height:58px;font-size:20px;background:" + KC[1] + ";color:" + KC[2]}>${k === "boutique" ? initials(s.name) : html`<${Icon} n=${KC[4]} s=${28} c="#0B1B3F" />`}</span><span class="grow"><h2 style="font-size:21px">${s.name}</h2><span class="small" style=${"color:" + KC[3]}>${k === "services" ? (s.metier || "Prestataire") + (s.zone ? " · " + s.zone : "") : s.city} · WhatsApp ${s.whatsapp}</span></span></div>
    <div class="ov-body col" style="gap:16px">
      ${s.status === "pending" && html`<div class="demo-note" style="background:var(--warn-soft);color:var(--warn);line-height:1.5"><b>${T.pending}</b> L'administrateur vérifie votre ${T.one}. Ajoutez déjà vos ${T.items} : ils seront visibles dès la validation, et vous serez prévenu.</div>`}
      ${s.status === "suspended" && html`<div class="demo-note" style="background:var(--danger-soft);color:var(--danger);line-height:1.5"><b>${T.susp}</b> par l'administrateur : vos annonces ne sont plus visibles sur Joyau. Contactez ${SUPPORT} pour en savoir plus.</div>`}
      ${(s.status === "pending" || isSeller()) && html`<${PushCard} compact title="Soyez prévenu sur ce téléphone" text=${"Validation de votre " + T.one + " et nouvelles de Joyau : recevez une notification, même application fermée."} />`}
      <div class="row" style="gap:8px"><div class="stat"><b>${list.filter(p => p.status === "online").length}</b><span>en ligne</span></div><div class="stat"><b>${views}</b><span>vues</span></div><div class="stat"><b>${clicks}</b><span>${T.clicks}</span></div></div>
      <button class="btn btn-j btn-block" onClick=${() => push("productForm", { shop: s })}><${Icon} n="plus" s=${19} w=${2.6} />${T.add}</button>
      <button class="btn btn-line btn-block" onClick=${() => push("seller", { id: s.id })}><${Icon} n="eye" s=${18} />${T.view}</button>
      <button class="btn btn-line btn-block" onClick=${() => shareLink(s.name, (k === "services" ? "Mes services : " : k === "immobilier" ? "Mes biens immobiliers : " : "Découvrez ma boutique ") + s.name + " sur Joyau", sLink(s))}><${Icon} n="share" s=${18} />${T.share}</button>
      <div class="section-title" style="margin:6px 0 0"><h2 style="font-size:18px">${k === "services" ? "Mes services" : k === "immobilier" ? "Mes biens" : "Mes annonces"}</h2></div>
      ${list.map(p => html`<div key=${p.id} class="card row" style="border-color:var(--j-line);align-items:flex-start">
        <span style="width:68px;height:68px;border-radius:14px;background:var(--j-soft);flex:none;overflow:hidden;display:flex">${p.photo_url ? html`<img src=${p.photo_url} alt="" style="width:100%;height:100%;object-fit:cover" loading="lazy" />` : html`<${ServiceVisual} p=${p} />`}</span>
        <span class="grow col" style="gap:4px;min-width:0"><b style="font-size:14.5px;line-height:1.3">${p.name}</b><span class="small" style="color:var(--j-muted)">${priceLabel(p)} · ${p.views} vues · ${p.clicks} ${k === "boutique" ? "commandes" : "demandes"}</span>
          <span class="row" style="gap:8px;margin-top:4px;flex-wrap:wrap"><span class=${"pill " + (p.status === "online" ? "pill-ok" : "pill-grey")}>${p.status === "online" ? "En ligne" : p.status === "hidden_admin" ? "Masqué par l'admin" : "Masqué"}</span>
            ${p.status !== "hidden_admin" && html`<button class="link" style="font-size:13px" onClick=${() => toggle(p)}>${p.status === "online" ? "Masquer" : "Remettre en ligne"}</button>`}
            <button class="link" style="font-size:13px" onClick=${() => push("productForm", { shop: s, edit: p })}>Modifier</button>
            <button class="link" style="font-size:13px;color:#B91C1C" onClick=${() => openSheet("confirm", { title: "Supprimer cette annonce ?", text: "« " + p.name + " » sera retirée de Joyau. Cette action est définitive.", ok: "Supprimer", fn: async () => { await q(sb.from("products").delete().eq("id", p.id)); toast("Annonce supprimée."); } })}>Supprimer</button></span></span>
      </div>`)}
      ${!mine.loading && !list.length && html`<${Empty} icon=${k === "services" ? "wrench" : k === "immobilier" ? "building" : "store"} title=${T.empty} text=${"Ajoutez votre premier " + T.item + " : il sera visible " + (s.status === "active" ? "par tous les clients de Joyau." : "dès la validation de votre " + T.one + ".")} />`}
      ${missing.map(other => html`<button key=${other} class="card row" style="text-align:left;border:1.5px dashed #B9C8EE;background:var(--j-soft)" onClick=${() => push("shopNew", { kind: other })}><span class="logo-sq" style="width:44px;height:44px;background:#fff"><${Icon} n=${other === "services" ? "wrench" : other === "immobilier" ? "building" : "store"} s=${22} c="#1D4ED8" /></span><span class="grow"><b>${OFFER[other][0]}</b><br /><span class="small" style="color:var(--j-muted)">${OFFER[other][1]}</span></span><${Icon} n="plus" s=${20} c="#1D4ED8" /></button>`)}
      ${isSeller() && !JOYAU_MODE && html`<div class="row" style="padding:14px;border-radius:18px;background:#FFF7DD;align-items:flex-start"><${Shield} s=${32} /><span class="grow small" style="line-height:1.5"><b>Vous êtes membre d'une église ?</b> Rejoignez Force Chrétienne : réseau professionnel, opportunités et badge <b>Membre vérifié</b> sur votre boutique.<br /><button class="link" style="margin-top:6px" onClick=${startUpgrade}>Rejoindre Force Chrétienne</button></span></div>`}
      ${(isSeller() || JOYAU_MODE) && html`<button class="link" style="align-self:center;margin-top:4px" onClick=${async () => { await signOut(); if (!JOYAU_MODE) { S.guest = true; UI.tab = "joyau"; rerender(); } }}>Se déconnecter</button>`}
    </div>
  </div>`;
}
/* Premier pas : produits ou services ? */
function ShopChoice() {
  const card = (kind, ic, title, text, pts, bg) => html`<button class="card col" style=${"text-align:left;gap:10px;padding:18px;border:2px solid var(--j-line);background:" + bg} onClick=${() => push("shopNew", { kind })}>
    <span class="row"><span class="logo-sq" style="width:50px;height:50px;background:#1D4ED8"><${Icon} n=${ic} s=${26} c="#fff" /></span><b style="font-family:var(--f-head);font-size:19px;line-height:1.15" class="grow">${title}</b><${Icon} n="arrow" s=${20} /></span>
    <span class="small" style="color:var(--j-muted);line-height:1.5">${text}</span>
    <span class="row" style="gap:6px;flex-wrap:wrap">${pts.map(x => html`<span key=${x} class="pill pill-j">${x}</span>`)}</span>
  </button>`;
  return html`<div class="overlay j-scope"><${OvHead} title="Vendre sur Joyau" />
    <div class="ov-body col" style="gap:14px">
      <h2 style="font-size:23px">Que proposez-vous ?</h2>
      <p class="muted" style="margin-top:-6px;line-height:1.5">Choisissez votre activité. Vous pourrez ouvrir les autres espaces plus tard.</p>
      <div class="sv-choice">
        ${card("boutique", "store", "Je vends des produits", "Ouvrez votre boutique : vêtements, téléphones, plats, électroménager… Les clients commandent sur votre WhatsApp.", ["Prix fixe", "Couleurs et tailles", "Commande WhatsApp"], "#fff")}
        ${card("immobilier", "building", "Je propose de l'immobilier", "Maisons à louer ou à vendre, hôtels, résidences meublées, terrains : les clients demandent une visite ou une réservation sur votre WhatsApp.", ["Jusqu'à 10 photos", "Visite ou réservation", "5 rubriques"], "#fff")}
        ${card("services", "wrench", "Je propose des services", "Créez votre espace prestataire : plomberie, couture, coiffure, cours, traiteur… Les clients vous demandent un devis sur WhatsApp.", ["Sur devis ou à partir de", "Zone d'intervention", "Photos de réalisations"], "#fff")}
      </div>
      <p class="small center" style="color:var(--j-muted)">Gratuit et sans commission. Votre espace est validé une fois par l'administrateur, puis vos annonces sont publiées instantanément.</p>
      ${(isSeller() || JOYAU_MODE) && html`<button class="link" style="align-self:center;margin-top:4px" onClick=${async () => { await signOut(); if (!JOYAU_MODE) { S.guest = true; UI.tab = "joyau"; rerender(); } }}>Se déconnecter</button>`}
    </div></div>`;
}
function ShopForm({ edit, kind }) {
  const k = kind || "boutique", T = KIND_TXT[k], sv = k === "services", im = k === "immobilier";
  const cur = edit ? (CACHE["my-shops"] || []).find(x => x.kind === k) : null;
  const me = S.me || {};
  const [f, setF] = useState(cur ? { name: cur.name, whatsapp: cur.whatsapp, tel: cur.tel || "", city: cur.city || "", description: cur.description || "", metier: cur.metier || "", zone: cur.zone || "", experience: cur.experience || "" }
    : { name: sv ? [me.prenoms, me.nom].filter(Boolean).join(" ") : "", whatsapp: me.whatsapp || me.tel || "", tel: me.tel || me.whatsapp || "", city: me.ville || "", description: "", metier: "", zone: me.ville || "", experience: "" });
  const [err, setErr] = useState(""); const [busy, setBusy] = useState(false);
  const set = k2 => e => setF(Object.assign({}, f, { [k2]: e.target.value }));
  const submit = async () => {
    if (!f.name.trim() || f.whatsapp.replace(/\D/g, "").length < 8) { setErr(sv ? "Indiquez votre nom de prestataire et un numéro WhatsApp valide." : "Donnez un nom à votre boutique et un numéro WhatsApp valide."); return; }
    if (sv && !f.metier) { setErr("Choisissez votre métier."); return; }
    setBusy(true);
    try {
      const row = { name: f.name.trim(), whatsapp: f.whatsapp.trim(), tel: (f.tel || "").trim(), city: f.city.trim() || "Abidjan", description: f.description.trim() };
      if (sv) Object.assign(row, { metier: f.metier, zone: f.zone.trim(), experience: f.experience.trim() });
      if (cur) await q(sb.from("shops").update(row).eq("id", cur.id)); else await q(sb.from("shops").insert(Object.assign({ owner: uid(), kind: k }, row)));
      delete CACHE["my-shops"]; UI.shopKind = k;
      if (cur) back(); else { UI.stack = UI.stack.filter(o => o.type !== "shopNew" && o.type !== "shop"); push("shop", { kind: k }); }
      refresh(); toast(cur ? "Modifications enregistrées." : isAdmin() ? (sv ? "Votre espace prestataire est ouvert !" : im ? "Votre espace immobilier est ouvert !" : "Votre boutique est ouverte !") : (sv ? "Espace prestataire créé ! Il sera visible après validation par l'administrateur." : im ? "Espace immobilier créé ! Il sera visible après validation par l'administrateur." : "Boutique créée ! Elle sera visible après validation par l'administrateur."));
    } catch (e) { fail(e); }
    setBusy(false);
  };
  return html`<div class="overlay j-scope"><${OvHead} title=${cur ? (sv ? "Modifier mon espace prestataire" : im ? "Modifier mon espace immobilier" : "Modifier ma boutique") : (sv ? "Mon espace prestataire" : im ? "Mon espace immobilier" : "Ouvrir ma boutique")} />
    <div class="ov-body col" style="gap:14px">
      ${!cur && html`<div style="background:#1D4ED8;color:#fff;border-radius:20px;padding:18px" class="col"><b style="font-family:var(--f-head);font-size:20px">${sv ? "Trouvez de nouveaux clients" : "Gratuit, sans commission"}</b><span class="small" style="color:#DCE7FF;line-height:1.5">${sv ? "Présentez votre métier et vos réalisations. Les clients vous demandent un devis directement sur votre WhatsApp. Votre espace est validé une fois par l'administrateur." : "L'administrateur valide votre boutique une seule fois, puis chaque produit que vous ajoutez est publié instantanément. Les commandes arrivent directement sur votre WhatsApp."}</span></div>`}
      <${Field} label=${sv ? "Votre nom ou celui de votre entreprise" : im ? "Nom de votre agence, hôtel, résidence ou votre nom" : "Nom de la boutique"} req><input id="sh-name" class="input" value=${f.name} onInput=${set("name")} placeholder=${sv ? "Ex. Koffi Plomberie Services" : im ? "Ex. Agence Akwaba Immobilier" : "Ex. Les Délices de Rose"} /><//>
      ${sv && html`<${Field} label="Votre métier" req><select id="sh-metier" class="input" value=${f.metier} onChange=${set("metier")}><option value="">Choisir…</option>${SERVICE_CATS.map(c => html`<option key=${c} value=${c}>${c}</option>`)}</select><//>`}
      <${Field} label="Numéro WhatsApp" req hint=${sv ? "Les demandes de devis arrivent sur ce numéro." : "Les acheteurs vous écrivent sur ce numéro. Format : 07 00 00 00 00 ou avec l'indicatif."}><input id="sh-wa" class="input" inputmode="tel" value=${f.whatsapp} onInput=${set("whatsapp")} placeholder="07 00 00 00 00" /><//>
      <${Field} label="Numéro pour les appels" hint="Affiche un bouton « Appeler » sur vos annonces. Laissez vide si vous ne souhaitez pas recevoir d'appels."><input id="sh-tel" class="input" type="tel" inputmode="tel" value=${f.tel} onInput=${set("tel")} placeholder="07 00 00 00 00" /><//>
      ${sv ? html`<${Field} label="Zone d'intervention" hint="Les communes ou quartiers où vous vous déplacez."><input id="sh-zone" class="input" value=${f.zone} onInput=${set("zone")} placeholder="Ex. Cocody, Bingerville, Riviera" /><//>
        <${Field} label="Expérience"><input id="sh-exp" class="input" value=${f.experience} onInput=${set("experience")} placeholder="Ex. 10 ans d'expérience" /><//>`
        : html`<${Field} label=${im ? "Commune" : "Ville ou quartier"}><input id="sh-city" class="input" value=${f.city} onInput=${set("city")} placeholder="Cocody" /><//>`}
      <${Field} label="Présentation"><textarea id="sh-desc" class="input" value=${f.description} onInput=${set("description")} placeholder=${sv ? "Votre savoir-faire, vos références, vos horaires…" : im ? "Votre activité, vos zones, vos conditions de visite ou de réservation…" : "Ce que vous vendez, vos délais de livraison…"}></textarea><//>
      ${err && html`<span class="err-msg">${err}</span>`}
      ${cur && html`<button type="button" class="link" style="order:99;align-self:center;color:#B91C1C;font-size:13.5px;margin-top:6px" onClick=${() => openSheet("confirm", { title: (sv ? "Fermer mon espace prestataire" : im ? "Fermer mon espace immobilier" : "Fermer ma boutique") + " ?", text: "« " + cur.name + " » et toutes ses annonces seront supprimées définitivement de Joyau. Cette action ne peut pas être annulée.", ok: sv || im ? "Fermer mon espace" : "Fermer ma boutique", fn: async () => { await q(sb.from("shops").delete().eq("id", cur.id)); delete CACHE["my-shops"]; UI.stack = []; toast(sv || im ? "Votre espace est fermé." : "Votre boutique est fermée."); } })}>${sv ? "Fermer mon espace prestataire" : im ? "Fermer mon espace immobilier" : "Fermer ma boutique"}</button>`}
      <${Busy} on=${busy} cls="btn btn-j btn-block" onClick=${submit}>${cur ? "Enregistrer" : sv ? "Créer mon espace prestataire" : im ? "Créer mon espace immobilier" : "Ouvrir ma boutique"}<//>
    </div></div>`;
}
/* Formulaire d'un service */
function ServiceForm({ shop, edit }) {
  const e0 = edit || {};
  const [f, setF] = useState({ name: e0.name || "", cat: e0.cat || shop.metier || SERVICE_CATS[0], mode: e0.price_mode || "des", price: e0.price ? String(e0.price) : "", zone: e0.zone || shop.zone || "", delai: e0.delai || "", description: e0.description || "" });
  const [pics, setPics] = useState([e0.photo_url].concat(e0.photos || []).filter(Boolean).map(u => ({ url: u })));
  const [err, setErr] = useState(""); const [busy, setBusy] = useState(false);
  const set = k => e => setF(Object.assign({}, f, { [k]: e.target.value }));
  const submit = async () => {
    const price = f.mode === "devis" ? 0 : parseInt(String(f.price).replace(/\D/g, ""), 10);
    if (!f.name.trim()) { setErr("Indiquez le nom du service."); return; }
    if (f.mode !== "devis" && !(price > 0)) { setErr("Indiquez un tarif, ou choisissez « Sur devis »."); return; }
    setBusy(true);
    try {
      const row = { name: f.name.trim(), cat: f.cat, price, price_mode: f.mode, zone: f.zone.trim(), delai: f.delai.trim(), description: f.description.trim() };
      const urls = [];
      for (const x of pics) urls.push(x.blob ? publicUrl("products", await uploadFile("products", x.blob, "service")) : x.url);
      row.photo_url = urls[0] || ""; row.photos = urls.slice(1);
      if (edit) await q(sb.from("products").update(row).eq("id", edit.id));
      else await q(sb.from("products").insert(Object.assign({ shop_id: shop.id, owner: uid() }, row)));
      back(); refresh(); toast(edit ? "Service mis à jour." : shop.status && shop.status !== "active" ? "Service enregistré : il sera visible dès la validation de votre espace." : "Service en ligne sur Joyau.");
    } catch (x) { fail(x); }
    setBusy(false);
  };
  return html`<div class="overlay j-scope"><${OvHead} title=${edit ? "Modifier le service" : "Nouveau service"} />
    <div class="ov-body col" style="gap:14px">
      <${Field} label="Nom du service" req><input id="sv-name" class="input" value=${f.name} onInput=${set("name")} placeholder="Ex. Installation et réparation de plomberie" /><//>
      <${Field} label="Métier"><select id="sv-cat" class="input" value=${f.cat} onChange=${set("cat")}>${SERVICE_CATS.map(c => html`<option key=${c} value=${c}>${c}</option>`)}</select><//>
      <${Field} label="Tarif" req>
        <div class="seg">${[["des", "À partir de"], ["fixe", "Prix fixe"], ["devis", "Sur devis"]].map(([k, l]) => html`<button type="button" key=${k} class=${f.mode === k ? "on" : ""} onClick=${() => setF(Object.assign({}, f, { mode: k }))}>${l}</button>`)}</div>
        ${f.mode !== "devis" ? html`<input id="sv-price" class="input" style="margin-top:8px" inputmode="numeric" value=${f.price} onInput=${set("price")} placeholder="Montant en FCFA, ex. 15000" />` : html`<span class="small" style="color:var(--j-muted);margin-top:6px">Le client vous décrit son besoin et vous lui envoyez votre prix sur WhatsApp.</span>`}
      <//>
      <${Field} label="Photos de vos réalisations" hint="Facultatif, jusqu'à 5 photos : chantiers terminés, avant / après, travaux réalisés. La première sert de photo principale.">
        <div class="sv-thumbs">${pics.map((x, i) => html`<span key=${i} class="sv-thumb"><img src=${x.blob ? x.prev : x.url} alt=${"Photo " + (i + 1)} /><button type="button" aria-label="Retirer cette photo" onClick=${() => setPics(pics.filter((_, j) => j !== i))}><${Icon} n="close" s=${14} /></button></span>`)}
        ${pics.length < 5 && html`<${Upload} key=${"up" + pics.length} id=${"sv-photo-" + pics.length} icon=${pics.length ? "plus" : "photo"} label="Ajouter une photo" sub=${pics.length + " / 5"} max=${1200} onFile=${(b, u) => setPics(pics.concat([{ blob: b, prev: u }]))} />`}</div><//>
      <${Field} label="Zone d'intervention"><input id="sv-zone" class="input" value=${f.zone} onInput=${set("zone")} placeholder="Ex. Cocody, Riviera, Bingerville" /><//>
      <${Field} label="Délai ou disponibilité"><input id="sv-delai" class="input" value=${f.delai} onInput=${set("delai")} placeholder="Ex. Intervention sous 24 h, 7 j / 7" /><//>
      <${Field} label="Description"><textarea id="sv-desc" class="input" value=${f.description} onInput=${set("description")} placeholder="Ce que comprend votre prestation, le matériel fourni, les garanties…"></textarea><//>
      ${err && html`<span class="err-msg">${err}</span>`}
      <${Busy} on=${busy} cls="btn btn-j btn-block" onClick=${submit}>${edit ? "Enregistrer" : "Mettre en ligne"}<//>
    </div></div>`;
}
/* Rubrique « Immobilier » : 5 onglets */
function ImmoPane({ items, loading }) {
  const sub = UI.jimmo || "Tout";
  const setSub = x => { UI.jimmo = x; UI.jf = {}; rerender(); };
  const inSub = items.filter(p => sub === "Tout" || immoSub(p) === sub);
  const list = sub === "Tout" ? inSub : applyFilters(inSub, sub, UI.jf || {});
  const publish = () => { const sh = CACHE["my-shops"] || []; if (S.session && S.me && sh.some(x => x.kind === "immobilier")) push("shop", { kind: "immobilier" }); else if (S.session && S.me && sh.length) push("shopNew", { kind: "immobilier" }); else openShop(); };
  return html`<div>
    <div class="sv-hero sv-photo" style="background:#0B1B3F"><img class="sv-bg" src=${IMG.immo} alt="" /><span class="sv-shade" style="--c1:#0B1B3F8C;--c2:#0B1B3F33;--c3:#0B1B3F00"></span><span class="col" style="gap:8px;position:relative;z-index:1"><span style="align-self:flex-start;background:#FFC93C;color:#0B1B3F;font-family:var(--f-head);font-size:11px;font-weight:800;letter-spacing:1.4px;padding:5px 10px;border-radius:999px">IMMOBILIER</span><h2>Votre prochain chez-vous est ici.</h2><span style="color:#C7D4F0;font-size:14px;line-height:1.5">Louez, achetez, réservez : demandez une visite ou une réservation directement sur WhatsApp.</span></span><span class="sv-hero-ic"><${Icon} n="building" s=${54} c="#0B1B3F" /></span></div>
    <div class="immo-tabs">${["Tout"].concat(IMMO_SUBS).map(x => { const c = x === "Tout" ? items.length : items.filter(p => immoSub(p) === x).length; return html`<button key=${x} class=${"immo-tab" + (x === sub ? " on" : "")} onClick=${() => setSub(x)}><b>${x === "Tout" ? "Tout l'immobilier" : x}</b><span>${x === "Tout" ? c + " annonce" + (c > 1 ? "s" : "") : IMMO_IC[x] + " · " + c}</span></button>`; })}</div>
    <div class="section-title"><h2>${sub === "Tout" ? "Toutes les annonces" : sub}</h2><span class="small" style="color:var(--j-muted)">${list.length} annonce${list.length > 1 ? "s" : ""}</span></div>
    <button class="link" style="margin:-6px 0 12px" onClick=${() => { UI.jcat = "Tout"; UI.jq = ""; UI.jf = {}; UI.jimmo = "Tout"; rerender(); }}>← Revenir à l'accueil Joyau</button>
    ${sub !== "Tout" && inSub.length > 0 && html`<${FilterBar} cat=${sub} items=${inSub} />`}
    ${loading && html`<${Loading} />`}
    <div class="pgrid">${list.map(p => html`<${ProductCard} key=${p.id} p=${p} />`)}</div>
    ${!loading && !list.length && html`<${Empty} icon="building" title=${inSub.length ? "Aucune annonce ne correspond" : "Les premières annonces arrivent"} text=${inSub.length ? "Modifiez ou effacez les filtres." : "Propriétaire, agence, hôtel ou résidence ? Publiez vos biens gratuitement."} />`}
    <div class="row sv-cta" style="margin-top:22px;padding:16px;border-radius:20px;background:#FFF7DD;gap:12px"><span class="logo-sq" style="background:#0B1B3F"><${Icon} n="building" s=${22} c="#FFC93C" /></span><span class="grow small" style="line-height:1.45"><b>Vous avez un bien à louer ou à vendre ?</b> Maison, hôtel, résidence meublée ou terrain : publiez-le et recevez les demandes sur WhatsApp.</span><button class="btn btn-sm btn-j" onClick=${publish}>Publier mon bien</button></div>
  </div>`;
}
/* Rubrique « Mode » : Femme / Homme / Enfant puis type d'article */
function ModePane({ items, loading }) {
  const g = UI.jmg || "Tout", t = UI.jmt || "Tout";
  const setG = x => { UI.jmg = x; UI.jmt = "Tout"; UI.jf = {}; rerender(); };
  const setT = x => { UI.jmt = x; rerender(); };
  const inG = items.filter(p => g === "Tout" || (p.specs || {}).genre === g);
  const inT = inG.filter(p => t === "Tout" || (p.specs || {}).tmode === t);
  const list = applyFilters(inT, "Mode", UI.jf || {});
  const types = g === "Tout" ? [] : modeTypes(g);
  return html`<div>
    <div class="sv-hero sv-hero-mode sv-photo" style="background:#D62839"><img class="sv-bg" src=${IMG.robe} alt="" style="object-position:center 25%" /><span class="sv-shade" style="--c1:#D628398C;--c2:#D6283933;--c3:#D6283900"></span><span class="col" style="gap:8px;position:relative;z-index:1"><span style="align-self:flex-start;background:#FFC93C;color:#0B1B3F;font-family:var(--f-head);font-size:11px;font-weight:800;letter-spacing:1.4px;padding:5px 10px;border-radius:999px">MODE</span><h2>Habillez-vous chez les créateurs d'ici.</h2><span style="color:#FFE4E7;font-size:14px;line-height:1.5">Femme, homme, enfant : vêtements, chaussures, sacs et pagnes. Commandez directement sur WhatsApp.</span></span><span class="sv-hero-ic" style="overflow:hidden"><img src=${IMG.robe} alt="" style="width:100%;height:100%;object-fit:cover" /></span></div>
    <div class="immo-tabs">${["Tout"].concat(MODE_GENRES).map(x => { const c = x === "Tout" ? items.length : items.filter(p => (p.specs || {}).genre === x).length; return html`<button key=${x} class=${"immo-tab" + (x === g ? " on" : "")} onClick=${() => setG(x)}><b>${x === "Tout" ? "Toute la mode" : "Mode " + x.toLowerCase()}</b><span>${c} annonce${c > 1 ? "s" : ""}</span></button>`; })}</div>
    ${types.length > 0 && html`<div class="chips" style="margin-top:10px">${["Tout"].concat(types).map(x => { const c = x === "Tout" ? inG.length : inG.filter(p => (p.specs || {}).tmode === x).length; return html`<button key=${x} class=${"chip" + (x === t ? " on" : "")} title=${x === "Tout" ? "" : MODE_HINT[g][x]} onClick=${() => setT(x)}>${x === "Tout" ? "Tous les articles" : x}${c ? " · " + c : ""}</button>`; })}</div>`}
    <div class="section-title"><h2>${g === "Tout" ? "Toute la mode" : t === "Tout" ? "Mode " + g.toLowerCase() : t + " · " + g}</h2><span class="small" style="color:var(--j-muted)">${list.length} annonce${list.length > 1 ? "s" : ""}</span></div>
    ${g !== "Tout" && t !== "Tout" && MODE_HINT[g][t] && html`<p class="small" style="color:var(--j-muted);margin:-8px 0 10px">${MODE_HINT[g][t]}</p>`}
    <button class="link" style="margin:-6px 0 12px" onClick=${() => { UI.jcat = "Tout"; UI.jq = ""; UI.jf = {}; UI.jmg = "Tout"; UI.jmt = "Tout"; rerender(); }}>← Revenir à l'accueil Joyau</button>
    ${inT.length > 0 && html`<${FilterBar} cat="Mode" items=${inT} />`}
    ${loading && html`<${Loading} />`}
    <div class="pgrid">${list.map(p => html`<${ProductCard} key=${p.id} p=${p} />`)}</div>
    ${!loading && !list.length && html`<${Empty} icon="store" title=${inT.length ? "Aucune annonce ne correspond" : "Pas encore d'annonce ici"} text=${inT.length ? "Modifiez ou effacez les filtres." : "Vous vendez de la mode ? Publiez vos articles gratuitement."}>${!inT.length && html`<button class="btn btn-j btn-sm" onClick=${openShop}>Vendre sur Joyau</button>`}<//>`}
  </div>`;
}
/* Rubrique « Prestations de services » */
function ServicesPane({ servs, loading }) {
  const [m, setM] = useState("Tous");
  const metiers = SERVICE_CATS.filter(c => servs.some(p => p.cat === c));
  const list = servs.filter(p => m === "Tous" || p.cat === m);
  return html`<div>
    <div class="sv-hero sv-photo" style="background:#1D4ED8"><img class="sv-bg" src=${IMG.outils} alt="" /><span class="sv-shade" style="--c1:#1D4ED88C;--c2:#1D4ED833;--c3:#1D4ED800"></span><span class="col" style="gap:8px;position:relative;z-index:1"><span class="tag" style="align-self:flex-start;background:#FFC93C;color:#0B1B3F;font-family:var(--f-head);font-size:11px;font-weight:800;letter-spacing:1.4px;padding:5px 10px;border-radius:999px">PRESTATIONS DE SERVICES</span><h2>Des professionnels près de chez vous.</h2><span style="color:#DCE7FF;font-size:14px;line-height:1.5">Choisissez un prestataire et demandez votre devis directement sur WhatsApp.</span></span><span class="sv-hero-ic"><${Icon} n="wrench" s=${54} c="#0B1B3F" /></span></div>
    ${metiers.length > 0 && html`<div class="chips" style="margin-top:14px">${["Tous"].concat(metiers).map(c => html`<button key=${c} class=${"chip" + (c === m ? " on" : "")} onClick=${() => setM(c)}>${c}</button>`)}</div>`}
    <div class="section-title"><h2>${m === "Tous" ? "Tous les prestataires" : m}</h2><span class="small" style="color:var(--j-muted)">${list.length} service${list.length > 1 ? "s" : ""}</span></div>
    <button class="link" style="margin:-6px 0 12px" onClick=${() => { UI.jcat = "Tout"; UI.jq = ""; rerender(); }}>← Revenir à l'accueil Joyau</button>
    ${loading && html`<${Loading} />`}
    <div class="pgrid">${list.map(p => html`<${ProductCard} key=${p.id} p=${p} />`)}</div>
    ${!loading && !list.length && html`<${Empty} icon="wrench" title="Les premiers prestataires arrivent" text="Vous êtes plombier, couturière, coiffeuse, traiteur… ? Proposez vos services gratuitement." />`}
    <div class="row sv-cta" style="margin-top:22px;padding:16px;border-radius:20px;background:#FFF7DD;gap:12px"><span class="logo-sq" style="background:#1D4ED8"><${Icon} n="wrench" s=${22} c="#fff" /></span><span class="grow small" style="line-height:1.45"><b>Vous êtes prestataire ?</b> Présentez vos services et recevez des demandes de devis sur WhatsApp.</span><button class="btn btn-sm btn-j" onClick=${() => { if (S.session && S.me && (CACHE["my-shops"] || []).length) push("shopNew", { kind: "services" }); else openShop(); }}>Proposer mes services</button></div>
  </div>`;
}
/* Fiche d'un service : demande de devis sur le WhatsApp du prestataire */
function ServiceView({ p }) {
  const all = useData("products", fetchProducts);
  const [ph, setPh] = useState(0);
  const [b, setB] = useState(""); const [lieu, setLieu] = useState(""); const [date, setDate] = useState(""); const [err, setErr] = useState("");
  useEffect(() => { sb.rpc("product_view", { p_id: p.id }).then(() => {}, () => {}); }, [p.id]);
  const shop = p.shops || {};
  const pics = [p.photo_url].concat(p.photos || []).filter(Boolean);
  const fav = getFavs().includes(p.id);
  const others = (all.data || []).filter(x => x.shop_id === p.shop_id && x.id !== p.id).slice(0, 4);
  const zone = p.zone || shop.zone;
  const ask = () => {
    if (b.trim().length < 5) { setErr("Décrivez votre besoin en quelques mots."); return; }
    setErr("");
    const lines = ["Bonjour " + shop.name + ", je vous contacte via Joyau pour une demande de devis :", "", "• Service : " + p.name];
    lines.push("• Mon besoin : " + b.trim());
    if (lieu.trim()) lines.push("• Lieu de l'intervention : " + lieu.trim());
    if (date.trim()) lines.push("• Date souhaitée : " + date.trim());
    lines.push("", "Merci de me faire parvenir votre devis.");
    sb.rpc("product_click", { p_id: p.id }).then(() => {}, () => {});
    openSheet("wa", { msg: lines.join("\n"), num: waNumber(shop.whatsapp), seller: shop.name, title: "Votre demande de devis est prête" });
  };
  return html`<div class="overlay j-scope wide">
    <${OvHead} title=${shop.name || "Joyau"} right=${html`<button class="icon-btn" style="background:var(--j-soft)" aria-label="Partager ce service" onClick=${() => shareLink(p.name, p.name + " sur Joyau", pLink(p))}><${Icon} n="share" s=${19} c="#0B1B3F" /></button><button class="icon-btn" style="background:var(--j-soft)" aria-label=${fav ? "Retirer des favoris" : "Ajouter aux favoris"} onClick=${() => toggleFav(p.id)}><${Icon} n="heart" s=${20} c=${fav ? "#D62839" : "#0B1B3F"} fill=${fav ? "#D62839" : "none"} /></button>`} />
    <div class="prod-grid"><div class="prod-ph-wrap"><div class="prod-ph" style="aspect-ratio:4/3;max-height:420px;width:100%;background:var(--j-soft);overflow:hidden;position:relative">${pics.length ? html`<img src=${pics[ph] || p.photo_url} alt=${p.name} style="width:100%;height:100%;object-fit:cover;display:block" />` : html`<${ServiceVisual} p=${p} big />`}</div>
      ${pics.length > 1 && html`<div class="sv-gal">${pics.map((u, i) => html`<button key=${i} class=${i === ph ? "on" : ""} aria-label=${"Photo " + (i + 1)} onClick=${() => setPh(i)}><img src=${u} alt="" /></button>`)}</div>`}</div>
    <div class="ov-body col" style="gap:16px">
      ${p.owner === uid() && shop.status && shop.status !== "active" && html`<div class="demo-note" style="background:var(--warn-soft);color:var(--warn)">Votre espace prestataire est en attente de validation : ce service sera visible dès qu'il sera validé.</div>`}
      <div class="col" style="gap:6px"><span class="pill pill-j" style="align-self:flex-start"><${Icon} n="wrench" s=${13} />${p.cat}</span><h1 style="font-size:23px;line-height:1.15">${p.name}</h1><b style="font-family:var(--f-head);font-size:24px">${priceLabel(p)}</b></div>
      <button class="card row" style="text-align:left;border-color:var(--j-line)" onClick=${() => push("seller", { id: p.shop_id })}><span class="logo-sq" style="background:#1D4ED8"><${Icon} n="wrench" s=${22} c="#fff" /></span><span class="grow"><b>${shop.name}</b><br /><span class="small" style="color:var(--j-muted)"><${SellerBadge} shop=${shop} />${shop.experience ? " · " + shop.experience : ""}</span></span><${Icon} n="arrow" s=${18} /></button>
      <div class="sv-info">${zone && html`<div><${Icon} n="pin" s=${18} c="#1D4ED8" /><span><b>Zone d'intervention</b><br />${zone}</span></div>`}${p.delai && html`<div><${Icon} n="calendar" s=${18} c="#1D4ED8" /><span><b>Délai / disponibilité</b><br />${p.delai}</span></div>`}</div>
      ${p.description && html`<p style="line-height:1.6;color:#33405C;white-space:pre-wrap">${p.description}</p>`}
      <div class="card col" style="gap:12px;border-color:var(--j-line);background:var(--j-soft)">
        <b style="font-family:var(--f-head);font-size:17px">Demander un devis</b>
        <${Field} label="Votre besoin" req><textarea id="dv-besoin" class="input" style="min-height:90px" value=${b} onInput=${e => setB(e.target.value)} placeholder="Ex. Fuite sous l'évier de la cuisine, à réparer rapidement"></textarea><//>
        <div class="row" style="gap:10px;align-items:flex-start"><span class="grow"><${Field} label="Lieu"><input id="dv-lieu" class="input" value=${lieu} onInput=${e => setLieu(e.target.value)} placeholder="Ex. Cocody Angré" /><//></span><span class="grow"><${Field} label="Date souhaitée"><input id="dv-date" class="input" value=${date} onInput=${e => setDate(e.target.value)} placeholder="Ex. samedi matin" /><//></span></div>
        ${err && html`<span class="err-msg">${err}</span>`}
        <button class="btn btn-j btn-block" style="height:56px;font-size:16px;padding:0 12px" onClick=${ask}><span style="display:inline-flex;flex:none"><${Icon} n="wa" s=${22} /></span>Demander un devis sur WhatsApp</button>
        ${telNumber(shop.tel) && html`<a class="btn btn-line btn-block" style="border-color:var(--j-line);color:#0B1B3F;height:50px" href=${"tel:+" + telNumber(shop.tel)}><${Icon} n="phone" s=${19} />Appeler ${shop.name}</a>`}
        <span class="center small" style="color:var(--j-muted)">Votre demande arrive directement sur le WhatsApp de ${shop.name}.</span>
      </div>
      <button class="btn btn-line btn-block" style="border-color:var(--j-line);color:#1D4ED8" onClick=${() => shareLink(p.name, p.name + " sur Joyau", pLink(p))}><${Icon} n="share" s=${18} />Partager ce service</button>
      ${others.length > 0 && html`<div><div class="section-title" style="margin-top:8px"><h2 style="font-size:18px">Autres services de ce prestataire</h2></div><div class="pgrid">${others.map(x => html`<${ProductCard} key=${x.id} p=${x} />`)}</div></div>`}
      ${p.owner !== uid() && html`<button class="link" style="align-self:center;color:#B91C1C;font-size:13.5px" onClick=${() => openSheet("report", { product_id: p.id, shop_id: p.shop_id, name: p.name })}><${Icon} n="flag" s=${15} c="#B91C1C" />Signaler ce service</button>`}
    </div></div>
  </div>`;
}
/* ===== Fiches techniques par catégorie ===== */
const ETAT = ["Neuf", "Comme neuf", "Occasion"];
const SPEC_F = {
  marque: { l: "Marque", ph: "Ex. Samsung" }, modele: { l: "Modèle", ph: "Ex. Galaxy A54" },
  etat: { l: "État", o: ETAT }, garantie: { l: "Garantie", ph: "Ex. 6 mois" },
  stockage: { l: "Stockage", o: ["16 Go", "32 Go", "64 Go", "128 Go", "256 Go", "512 Go", "1 To", "2 To"] },
  ram: { l: "Mémoire vive (RAM)", o: ["2 Go", "3 Go", "4 Go", "6 Go", "8 Go", "12 Go", "16 Go", "32 Go"] },
  processeur: { l: "Processeur", ph: "Ex. Intel Core i5" },
  matiere: { l: "Matière", ph: "Ex. Wax 100 % coton" },
  transaction: { l: "Vente ou location", o: ["Vente", "Location"] },
  type: { l: "Type de bien", o: ["Maison / Villa", "Appartement", "Terrain", "Magasin / Bureau", "Hôtel / Résidence meublée"] },
  superficie: { l: "Superficie (m²)", ph: "Ex. 250", num: 1, u: " m²" }, pieces: { l: "Nombre de pièces", ph: "Ex. 4", num: 1 },
  commune: { l: "Commune", ph: "Ex. Cocody" }, quartier: { l: "Quartier", ph: "Ex. Riviera Faya" },
  papiers: { l: "Papiers", o: ["ACD", "Titre foncier", "Lettre d'attribution", "Attestation villageoise", "Autre"] },
  annee: { l: "Année", ph: "Ex. 2018", num: 1 }, km: { l: "Kilométrage", ph: "Ex. 85000", num: 1, u: " km" },
  carburant: { l: "Carburant", o: ["Essence", "Diesel", "Hybride", "Électrique"] }, boite: { l: "Boîte de vitesses", o: ["Manuelle", "Automatique"] },
  portion: { l: "Portion", ph: "Ex. 1 personne, plateau de 10" }, preparation: { l: "Délai de préparation", ph: "Ex. 2 h, commande la veille" },
  livraison: { l: "Zone de livraison", ph: "Ex. Cocody, Plateau, Marcory" },
  /* Immobilier */
  itype: { l: "Type de bien", o: ["Villa", "Maison basse", "Duplex", "Appartement", "Studio"] },
  chambres: { l: "Chambres", ph: "Ex. 3", num: 1 }, sdb: { l: "Salles d'eau", ph: "Ex. 2", num: 1 },
  caution: { l: "Caution (en mois)", ph: "Ex. 2", num: 1, u: " mois" }, avance: { l: "Avance (en mois)", ph: "Ex. 2", num: 1, u: " mois" },
  terrain_sup: { l: "Superficie du terrain (m²)", ph: "Ex. 600", num: 1, u: " m²" },
  equip: { l: "Équipements", multi: 1, o: ["Meublé", "Climatisation", "Parking", "Gardien", "Cuisine équipée", "Eau chaude", "Piscine", "Jardin", "Groupe électrogène", "Forage", "Wi-Fi", "Ascenseur"] },
  etoiles: { l: "Classement", o: ["Non classé", "1 étoile", "2 étoiles", "3 étoiles", "4 étoiles", "5 étoiles"] },
  services_h: { l: "Services", multi: 1, o: ["Piscine", "Wi-Fi", "Restaurant", "Petit-déjeuner", "Bar", "Parking", "Climatisation", "Navette aéroport", "Salle de conférence", "Plage privée"] },
  capacite: { l: "Capacité (personnes)", ph: "Ex. 4", num: 1, u: " pers." }, sejour_min: { l: "Séjour minimum", ph: "Ex. 2 nuits" },
  prix_mois: { l: "Prix au mois (facultatif, FCFA)", ph: "Ex. 600000", num: 1, u: " FCFA" },
  superficie_t: { l: "Superficie", ph: "Ex. 500 m² ou 2 hectares" },
  lotissement: { l: "Lotissement", o: ["Loti", "Non loti"] },
  viab: { l: "Viabilisation", multi: 1, o: ["Eau", "Électricité", "Route bitumée"] },
  prix_type: { l: "Le prix indiqué est", o: ["Prix total", "Prix au m²"] },
  /* Mode */
  genre: { l: "Genre", o: ["Femme", "Homme", "Enfant"] },
  tmode: { l: "Type d'article", o: ["Vêtements", "Tenues traditionnelles", "Chaussures", "Sacs & maroquinerie", "Accessoires", "Pagnes & tissus", "Sport"] }
};
/* Rubrique Mode : genre puis type d'article */
const MODE_GENRES = ["Femme", "Homme", "Enfant"];
const modeTypes = g => g === "Enfant" ? SPEC_F.tmode.o.slice(0, 5) : SPEC_F.tmode.o;
const MODE_HINT = {
  Femme: { "Vêtements": "Robes, jupes, hauts, pantalons, ensembles", "Tenues traditionnelles": "Complets pagne, boubous, kaba", "Chaussures": "Talons, sandales, baskets, ballerines", "Sacs & maroquinerie": "Sacs à main, pochettes", "Accessoires": "Foulards, ceintures, lunettes, perruques", "Pagnes & tissus": "Wax, bazin, kita", "Sport": "Tenues et chaussures de sport" },
  Homme: { "Vêtements": "Chemises, t-shirts, pantalons, costumes", "Tenues traditionnelles": "Boubous, complets, chemises wax", "Chaussures": "Mocassins, baskets, sandales, babouches", "Sacs & maroquinerie": "Sacoches, portefeuilles", "Accessoires": "Ceintures, casquettes, lunettes, cravates", "Pagnes & tissus": "Bazin, tissus", "Sport": "Tenues et chaussures de sport" },
  Enfant: { "Vêtements": "Fille, garçon, bébé", "Tenues traditionnelles": "Tenues de fête", "Chaussures": "Chaussures enfant", "Sacs & maroquinerie": "Cartables, sacs", "Accessoires": "Casquettes, accessoires" }
};
/* Tailles proposées au vendeur selon le genre et le type */
function modeSizes(g, t) {
  if (t === "Chaussures") return g === "Enfant" ? ["20", "22", "24", "26", "28", "30", "32", "34", "36"] : ["36", "37", "38", "39", "40", "41", "42", "43", "44", "45", "46"];
  if (t === "Sacs & maroquinerie" || t === "Accessoires") return ["Taille unique"];
  if (t === "Pagnes & tissus") return ["2 yards", "3 yards", "6 yards", "12 yards"];
  if (g === "Enfant") return ["0-3 mois", "6 mois", "1 an", "2 ans", "4 ans", "6 ans", "8 ans", "10 ans", "12 ans", "14 ans"];
  return ["XS", "S", "M", "L", "XL", "XXL", "3XL", "Taille unique"];
}
/* Les 5 rubriques de l'espace immobilier */
const IMMO_SUBS = ["Maisons à louer", "Maisons à vendre", "Hôtels", "Résidences meublées", "Terrains"];
const IMMO_IC = { "Maisons à louer": "Pour vivre au mois", "Maisons à vendre": "Devenez propriétaire", "Hôtels": "Pour vos séjours", "Résidences meublées": "Tout équipé, à la nuit", "Terrains": "Pour bâtir" };
/* Pour chaque catégorie : champs, choix proposés à l'acheteur, type d'action */
const CAT_SPECS = {
  "Mode": { f: ["genre", "tmode", "marque", "matiere", "etat"], o1: "Couleur", o2: "Taille", ph1: "Rouge, Noir, Blanc", ph2: "S, M, L, XL ou 38, 39, 40" },
  "Téléphones": { f: ["marque", "modele", "stockage", "ram", "etat", "garantie"], o1: "Couleur", ph1: "Noir, Bleu" },
  "Informatique": { f: ["marque", "modele", "processeur", "ram", "stockage", "etat", "garantie"], o1: "Couleur", ph1: "Gris, Noir" },
  "Électroménager": { f: ["marque", "modele", "etat", "garantie"], o1: "Couleur", ph1: "Blanc, Inox" },
  "Immobilier": { f: ["transaction", "type", "superficie", "pieces", "commune", "quartier", "papiers"], act: "visite", one: 1 },
  "Maisons à louer": { f: ["itype", "pieces", "chambres", "sdb", "superficie", "commune", "quartier", "caution", "avance", "equip"], act: "visite", one: 1, immo: 1, unit: " / mois", priceL: "Loyer par mois (FCFA)", out: "Déjà loué", ph: "Ex. Villa 4 pièces à Cocody Angré" },
  "Maisons à vendre": { f: ["itype", "pieces", "chambres", "sdb", "superficie", "terrain_sup", "commune", "quartier", "papiers", "equip"], act: "visite", one: 1, immo: 1, priceL: "Prix de vente (FCFA)", out: "Vendu", ph: "Ex. Duplex 6 pièces avec piscine" },
  "Hôtels": { f: ["etoiles", "chambres", "commune", "quartier", "services_h"], act: "resa", one: 1, immo: 1, unit: " / nuit", from: 1, priceL: "Prix de la nuit, à partir de (FCFA)", out: "Complet", ph: "Ex. Hôtel Le Baobab" },
  "Résidences meublées": { f: ["chambres", "capacite", "sejour_min", "prix_mois", "commune", "quartier", "equip"], act: "resa", one: 1, immo: 1, unit: " / nuit", priceL: "Prix par nuit (FCFA)", out: "Indisponible", ph: "Ex. Résidence 2 chambres à Riviera" },
  "Terrains": { f: ["superficie_t", "commune", "quartier", "papiers", "lotissement", "viab", "prix_type"], act: "terrain", one: 1, immo: 1, priceL: "Prix (FCFA)", out: "Vendu", ph: "Ex. Terrain de 500 m² à Bingerville" },
  "Auto & Moto": { f: ["marque", "modele", "annee", "km", "carburant", "boite", "etat"], act: "contact", one: 1 },
  "Gastronomie": { f: ["portion", "preparation", "livraison"], o1: "Choix", o2: "Accompagnement", ph1: "Poulet, Poisson", ph2: "Attiéké, Alloco" },
  "Beauté": { f: ["marque", "etat"], o1: "Contenance", ph1: "50 ml, 100 ml" },
  "Bijoux & Montres": { f: ["marque", "matiere", "etat"], o1: "Couleur", o2: "Taille", ph1: "Or, Argent", ph2: "52, 54, 56" },
  "Maison": { f: ["marque", "matiere", "etat"], o1: "Couleur", o2: "Dimensions", ph1: "Beige, Gris", ph2: "160x200, 180x200" },
  "Bébé": { f: ["marque", "etat"], o1: "Couleur", o2: "Âge / taille", ph1: "Bleu, Rose", ph2: "0-3 mois, 3-6 mois" }
};
const catSpec = c => CAT_SPECS[c] || { f: ["marque", "etat"], o1: "Couleur", o2: "Taille", ph1: "Rouge, Noir", ph2: "S, M, L" };
/* Prix d'une annonce immobilière : « / mois », « / nuit », « à partir de », « / m² » */
function immoPrice(p) { const C = CAT_SPECS[p.cat]; if (!C || !C.immo) return null; const suf = C.unit || (p.specs && p.specs.prix_type === "Prix au m²" ? " / m²" : ""); return (C.from ? "À partir de " : "") + fmt(p.price) + suf; }
const isImmo = p => p.kind === "immobilier" || p.cat === "Immobilier";
function immoSub(p) { if (p.kind === "immobilier" || IMMO_SUBS.includes(p.cat)) return p.cat; const s = p.specs || {}; return s.type === "Terrain" ? "Terrains" : s.type === "Hôtel / Résidence meublée" ? "Résidences meublées" : s.transaction === "Location" ? "Maisons à louer" : "Maisons à vendre"; }
function specVal(k, v) { const d = SPEC_F[k] || {}; if (Array.isArray(v)) return v.join(", "); if (v === undefined || v === null || v === "") return ""; return d.num ? String(v).replace(/\B(?=(\d{3})+(?!\d))/g, " ") + (d.u || "") : String(v); }
/* Ligne courte sous le nom du produit (carte) */
function specLine(p) {
  const s = p.specs || {}, c = p.cat;
  const pc = n => n && n + (+n > 1 ? " pièces" : " pièce");
  const parts = c === "Maisons à louer" || c === "Maisons à vendre" ? [s.itype, pc(s.pieces), s.superficie && specVal("superficie", s.superficie), s.commune]
    : c === "Hôtels" ? [s.etoiles, s.chambres && s.chambres + " chambres", s.commune]
    : c === "Résidences meublées" ? [s.chambres && s.chambres + (+s.chambres > 1 ? " chambres" : " chambre"), s.capacite && s.capacite + " pers.", s.commune]
    : c === "Terrains" ? [s.superficie_t, s.papiers, s.commune]
    : c === "Immobilier" ? [s.transaction, s.pieces && s.pieces + (+s.pieces > 1 ? " pièces" : " pièce"), s.superficie && specVal("superficie", s.superficie), s.commune]
    : c === "Auto & Moto" ? [s.annee, s.km && specVal("km", s.km), s.carburant, s.boite]
    : c === "Téléphones" || c === "Informatique" ? [s.stockage, s.ram && s.ram + " RAM", s.etat]
    : c === "Gastronomie" ? [s.portion]
    : c === "Mode" ? [s.genre, s.tmode, s.marque || s.etat]
    : [s.marque, s.etat];
  return parts.filter(Boolean).join(" · ");
}
function specRows(p) { const s = p.specs || {}; return catSpec(p.cat).f.filter(k => s[k] !== undefined && s[k] !== "" && !(Array.isArray(s[k]) && !s[k].length)).map(k => [SPEC_F[k].l.replace(/ \((m²|en mois|personnes|facultatif, FCFA)\)/, ""), specVal(k, s[k])]); }
/* Disponibilité (stock) */
function stockInfo(p) {
  const one = catSpec(p.cat).one;
  if (p.stock === 0 && catSpec(p.cat).out) return { out: true, txt: catSpec(p.cat).out };
  if (p.stock === 0) return { out: true, txt: one ? (p.cat === "Immobilier" && (p.specs || {}).transaction === "Location" ? "Déjà loué" : "Vendu") : "Rupture de stock" };
  if (!one && p.stock > 0 && p.stock <= 5) return { low: true, txt: "Plus que " + p.stock + " disponible" + (p.stock > 1 ? "s" : "") };
  if (!one && p.stock > 5) return { txt: "En stock" };
  return null;
}

/* ===== Filtres d'une catégorie ===== */
function applyFilters(list, cat, F) {
  let r = list.filter(p => {
    const s = p.specs || {};
    if (F.min && p.price < +F.min) return false;
    if (F.max && p.price > +F.max) return false;
    if (F.etat && s.etat !== F.etat) return false;
    if (F.marque && (s.marque || "").toLowerCase() !== F.marque.toLowerCase()) return false;
    if (F.taille && !(p.sizes || []).includes(F.taille)) return false;
    if (F.transaction && s.transaction !== F.transaction) return false;
    if (F.type && s.type !== F.type) return false;
    if (F.commune && (s.commune || (p.shops || {}).city || "").toLowerCase() !== F.commune.toLowerCase()) return false;
    if (F.carburant && s.carburant !== F.carburant) return false;
    if (F.itype && s.itype !== F.itype) return false;
    if (F.papiers && s.papiers !== F.papiers) return false;
    if (F.etoiles && s.etoiles !== F.etoiles) return false;
    if (F.lotissement && s.lotissement !== F.lotissement) return false;
    if (F.pieces && !(+s.pieces >= +F.pieces)) return false;
    if (F.chambres && !(+s.chambres >= +F.chambres)) return false;
    if (F.equip && !([].concat(s.equip || [], s.services_h || []).includes(F.equip))) return false;
    if (F.dispo && p.stock === 0) return false;
    if (F.genre && s.genre !== F.genre) return false;
    if (F.tmode && s.tmode !== F.tmode) return false;
    return true;
  });
  if (F.tri === "asc") r = r.slice().sort((a, b) => a.price - b.price);
  if (F.tri === "desc") r = r.slice().sort((a, b) => b.price - a.price);
  return r;
}
function FilterBar({ cat, items }) {
  const F = UI.jf || (UI.jf = {});
  const [open, setOpen] = useState(false);
  const set = (k, v) => { UI.jf = Object.assign({}, F, { [k]: v }); rerender(); };
  const uniq = arr => Array.from(new Set(arr.filter(Boolean))).sort((a, b) => String(a).localeCompare(String(b), "fr"));
  const spec = catSpec(cat), has = k => spec.f.includes(k);
  const marques = uniq(items.map(p => (p.specs || {}).marque));
  const tailles = cat === "Mode" ? uniq([].concat.apply([], items.map(p => p.sizes || []))) : [];
  const communes = cat === "Immobilier" || IMMO_SUBS.includes(cat) ? uniq(items.map(p => (p.specs || {}).commune)) : [];
  const n = Object.keys(F).filter(k => F[k] && k !== "tri").length;
  const sel = (k, label, opts) => html`<label class="jf-f"><span>${label}</span><select class="input" value=${F[k] || ""} onChange=${e => set(k, e.target.value)}><option value="">Tous</option>${opts.map(o => html`<option key=${o} value=${o}>${o}</option>`)}</select></label>`;
  return html`<div class="jf">
    <div class="row" style="gap:8px;flex-wrap:wrap">
      <button class=${"chip" + (open || n ? " on" : "")} onClick=${() => setOpen(!open)}><${Icon} n="search" s=${15} />Filtrer${n ? " (" + n + ")" : ""}</button>
      ${cat === "Immobilier" && ["Vente", "Location"].map(t => html`<button key=${t} class=${"chip" + (F.transaction === t ? " on" : "")} onClick=${() => set("transaction", F.transaction === t ? "" : t)}>${t === "Vente" ? "À vendre" : "À louer"}</button>`)}
      <select class="input jf-tri" value=${F.tri || ""} onChange=${e => set("tri", e.target.value)} aria-label="Trier"><option value="">Plus récents</option><option value="asc">Prix croissant</option><option value="desc">Prix décroissant</option></select>
    </div>
    ${open && html`<div class="jf-panel">
      <label class="jf-f"><span>Prix min (FCFA)</span><input class="input" inputmode="numeric" value=${F.min || ""} onInput=${e => set("min", e.target.value.replace(/\D/g, ""))} placeholder="0" /></label>
      <label class="jf-f"><span>Prix max (FCFA)</span><input class="input" inputmode="numeric" value=${F.max || ""} onInput=${e => set("max", e.target.value.replace(/\D/g, ""))} placeholder="Illimité" /></label>
      ${has("marque") && marques.length > 0 && sel("marque", "Marque", marques)}
      ${has("etat") && sel("etat", "État", ETAT)}
      ${tailles.length > 0 && sel("taille", "Taille", tailles)}
      ${cat === "Immobilier" && sel("type", "Type de bien", SPEC_F.type.o)}
      ${communes.length > 0 && sel("commune", "Commune", communes)}
      ${cat === "Auto & Moto" && sel("carburant", "Carburant", SPEC_F.carburant.o)}
      ${has("itype") && sel("itype", "Type de bien", SPEC_F.itype.o)}
      ${has("pieces") && sel("pieces", "Pièces (minimum)", ["1", "2", "3", "4", "5", "6"])}
      ${has("chambres") && sel("chambres", "Chambres (minimum)", ["1", "2", "3", "4", "5"])}
      ${has("etoiles") && sel("etoiles", "Classement", SPEC_F.etoiles.o)}
      ${has("papiers") && sel("papiers", "Papiers", SPEC_F.papiers.o)}
      ${has("lotissement") && sel("lotissement", "Lotissement", SPEC_F.lotissement.o)}
      ${has("equip") && sel("equip", "Équipement", SPEC_F.equip.o)}
      ${has("services_h") && sel("equip", "Service", SPEC_F.services_h.o)}
      <label class="jf-f jf-check"><input type="checkbox" checked=${!!F.dispo} onChange=${e => set("dispo", e.target.checked)} /><span>Disponible uniquement</span></label>
      ${n > 0 && html`<button class="link" style="align-self:end;padding:10px 0" onClick=${() => { UI.jf = { tri: F.tri }; rerender(); }}>Effacer les filtres</button>`}
    </div>`}
  </div>`;
}

/* ===== Formulaire produit (adapté à la catégorie) ===== */
function ProductForm({ shop, edit }) {
  if (shop && shop.kind === "services") return html`<${ServiceForm} shop=${shop} edit=${edit} />`;
  const e0 = edit || {};
  const immo = shop && shop.kind === "immobilier", maxX = immo ? 9 : 4;
  const [f, setF] = useState({ name: e0.name || "", cat: e0.cat && e0.cat !== "Services" ? e0.cat : immo ? IMMO_SUBS[0] : "Mode", price: e0.price ? String(e0.price) : "", description: e0.description || "", opts: (e0.opts || []).join(", "), sizes: (e0.sizes || []).join(", "), stock: e0.stock === null || e0.stock === undefined ? "" : String(e0.stock) });
  const [sp, setSp] = useState(Object.assign({}, e0.specs || {}));
  const [photo, setPhoto] = useState(null); const [prev, setPrev] = useState(e0.photo_url || "");
  const [extra, setExtra] = useState((e0.photos || []).map(u => ({ url: u })));
  const [err, setErr] = useState(""); const [busy, setBusy] = useState(false);
  const set = k => e => setF(Object.assign({}, f, { [k]: e.target.value }));
  const setS = k => e => setSp(Object.assign({}, sp, { [k]: e.target.value }));
  const togS = (k, o) => { const a = Array.isArray(sp[k]) ? sp[k] : []; setSp(Object.assign({}, sp, { [k]: a.includes(o) ? a.filter(x => x !== o) : a.concat([o]) })); };
  const split = s => s.split(",").map(x => x.trim()).filter(Boolean);
  const C = catSpec(f.cat);
  const loc = f.cat === "Immobilier" && sp.transaction === "Location";
  const submit = async () => {
    const price = parseInt(String(f.price).replace(/\D/g, ""), 10);
    if (!f.name.trim() || isNaN(price) || price < 0 || (!photo && !prev)) { setErr("Ajoutez une photo, un nom et un prix."); return; }
    if (f.cat === "Immobilier" && !sp.transaction) { setErr("Indiquez s'il s'agit d'une vente ou d'une location."); return; }
    if (f.cat === "Mode" && (!sp.genre || !sp.tmode)) { setErr("Mode : choisissez le genre (Femme, Homme ou Enfant) et le type d'article."); return; }
    setBusy(true);
    try {
      const photo_url = photo ? publicUrl("products", await uploadFile("products", photo, "produit")) : e0.photo_url;
      const photos = [];
      for (const x of extra) photos.push(x.blob ? publicUrl("products", await uploadFile("products", x.blob, "produit")) : x.url);
      const specs = {}; C.f.forEach(k => { if (SPEC_F[k].multi) { if (Array.isArray(sp[k]) && sp[k].length) specs[k] = sp[k]; return; } const v = String(sp[k] || "").trim(); if (v) specs[k] = SPEC_F[k].num ? (v.match(/\d[\d\s.]*/) || [""])[0].replace(/[\s.]/g, "") : v; if (specs[k] === "") delete specs[k]; });
      const opts = C.o1 ? split(f.opts) : [], sizes = C.o2 ? split(f.sizes) : [];
      const stock = C.one ? (f.stock === "0" ? 0 : null) : (String(f.stock).trim() === "" ? null : Math.max(0, parseInt(String(f.stock).replace(/\D/g, ""), 10) || 0));
      const row = { name: f.name.trim(), cat: f.cat, price, description: f.description.trim(), photo_url, photos, specs, stock, opt_label: opts.length ? C.o1 : "", opts, size_label: sizes.length ? C.o2 : "", sizes };
      if (edit) await q(sb.from("products").update(row).eq("id", edit.id));
      else await q(sb.from("products").insert(Object.assign({ shop_id: shop.id, owner: uid() }, row)));
      back(); refresh(); toast(edit ? "Annonce mise à jour." : shop.status && shop.status !== "active" ? "Annonce enregistrée : elle sera visible dès la validation de votre " + (immo ? "espace immobilier." : "boutique.") : "Annonce en ligne sur Joyau.");
    } catch (x) { fail(x); }
    setBusy(false);
  };
  const pick = (k, o) => { const nx = Object.assign({}, sp, { [k]: sp[k] === o ? "" : o }); if (k === "genre" && !modeTypes(nx.genre).includes(nx.tmode)) nx.tmode = ""; setSp(nx); };
  const field = k => { const d = SPEC_F[k];
    if (k === "genre" || k === "tmode") { const opts = k === "tmode" ? modeTypes(sp.genre) : d.o; return html`<div key=${k} class="field pf-wide"><label>${d.l} <span style="color:#D62839">*</span></label>${k === "tmode" && !sp.genre ? html`<span class="small" style="color:var(--j-muted)">Choisissez d'abord le genre.</span>` : html`<div class="row" style="gap:8px;flex-wrap:wrap">${opts.map(o => html`<button type="button" id=${"sp-" + k + "-" + o.replace(/\W+/g, "")} key=${o} class=${"opt" + (sp[k] === o ? " on" : "")} onClick=${() => pick(k, o)}>${o}</button>`)}</div>`}</div>`; }
    if (d.multi) return html`<div key=${k} class="field pf-wide"><label>${d.l}</label><div class="row" style="gap:8px;flex-wrap:wrap">${d.o.map(o => html`<button type="button" key=${o} class=${"opt" + ((sp[k] || []).includes(o) ? " on" : "")} onClick=${() => togS(k, o)}>${o}</button>`)}</div></div>`; return html`<${Field} key=${k} label=${d.l} req=${k === "transaction"}>${d.o ? html`<select id=${"sp-" + k} class="input" value=${sp[k] || ""} onChange=${setS(k)}><option value="">Choisir…</option>${d.o.map(o => html`<option key=${o} value=${o}>${o}</option>`)}</select>` : html`<input id=${"sp-" + k} class="input" inputmode=${d.num ? "numeric" : "text"} value=${sp[k] || ""} onInput=${setS(k)} placeholder=${d.ph || ""} />`}<//>`; };
  return html`<div class="overlay j-scope"><${OvHead} title=${edit ? "Modifier l'annonce" : "Nouvelle annonce"} />
    <div class="ov-body col" style="gap:14px">
      <${Field} label=${immo ? "Type d'annonce" : "Catégorie"} req><select id="pp-cat" class="input" value=${f.cat} onChange=${set("cat")}>${(immo ? IMMO_SUBS : CATS.slice(1).filter(c => c !== "Services" && (c !== "Immobilier" || f.cat === "Immobilier"))).map(c => html`<option key=${c} value=${c}>${c}</option>`)}</select><//>
      <${Field} label="Photo principale" req><${Upload} id="pf-photo" icon="photo" label="Ajouter une photo" sub="Lumière naturelle, fond simple" preview=${prev} max=${1200} onFile=${(b, u) => { setPhoto(b); setPrev(u); }} /><//>
      <${Field} label="Autres photos" hint=${immo ? "Jusqu'à 9 photos de plus : chaque pièce, l'extérieur, la vue, le terrain…" : "Jusqu'à 4 photos de plus : autres angles, détails, intérieur…"}>
        <div class="sv-thumbs">${extra.map((x, i) => html`<span key=${i} class="sv-thumb"><img src=${x.blob ? x.prev : x.url} alt=${"Photo " + (i + 2)} /><button type="button" aria-label="Retirer cette photo" onClick=${() => setExtra(extra.filter((_, j) => j !== i))}><${Icon} n="close" s=${14} /></button></span>`)}
        ${extra.length < maxX && html`<${Upload} key=${"up" + extra.length} id=${"pf-extra-" + extra.length} icon="plus" label="Ajouter une photo" sub=${extra.length + " / " + maxX} max=${1200} onFile=${(b, u) => setExtra(extra.concat([{ blob: b, prev: u }]))} />`}</div><//>
      <${Field} label="Nom de l'annonce" req><input id="pp-name" class="input" value=${f.name} onInput=${set("name")} placeholder=${C.ph ? C.ph : f.cat === "Immobilier" ? "Ex. Villa 4 pièces avec piscine" : f.cat === "Auto & Moto" ? "Ex. Toyota Corolla 2018" : f.cat === "Téléphones" ? "Ex. Samsung Galaxy A54" : f.cat === "Gastronomie" ? "Ex. Poulet braisé + attiéké" : "Ex. Robe wax cintrée"} /><//>
      <${Field} label=${C.priceL || (loc ? "Loyer par mois (FCFA)" : "Prix (FCFA)")} req><input id="pp-price" class="input" inputmode="numeric" value=${f.price} onInput=${set("price")} placeholder=${loc ? "Ex. 350000" : "Ex. 5000"} /><//>
      <div class="card col" style="gap:12px;border-color:var(--j-line);background:var(--j-soft)">
        <b>${immo ? "Caractéristiques · " : "Fiche technique · "}${f.cat}</b>
        <div class="pf-grid">${C.f.map(field)}</div>
      </div>
      ${(C.o1 || C.o2) && html`<div class="card col" style="gap:12px;border-color:var(--j-line)">
        <b>Choix proposés à l'acheteur <span class="small" style="color:var(--j-muted);font-weight:500">(facultatif)</span></b>
        ${C.o1 && html`<${Field} label=${C.o1}><input id="pp-opts" class="input" value=${f.opts} onInput=${set("opts")} placeholder=${C.ph1} /><//>`}
        ${C.o2 && html`<${Field} label=${C.o2}><input id="pp-sizes" class="input" value=${f.sizes} onInput=${set("sizes")} placeholder=${f.cat === "Mode" ? modeSizes(sp.genre, sp.tmode).slice(0, 4).join(", ") : C.ph2} />
          ${f.cat === "Mode" && sp.tmode && html`<div class="row" style="gap:6px;flex-wrap:wrap;margin-top:8px">${modeSizes(sp.genre, sp.tmode).map(z => { const cur = split(f.sizes), on = cur.includes(z); return html`<button type="button" key=${z} class=${"opt" + (on ? " on" : "")} style="padding:6px 11px;font-size:13px" onClick=${() => setF(Object.assign({}, f, { sizes: (on ? cur.filter(x => x !== z) : cur.concat([z])).join(", ") }))}>${z}</button>`; })}</div>`}<//>`}
        <span class="tiny" style="color:var(--j-muted)">Séparez les valeurs par des virgules. L'acheteur choisit et son choix part dans le message WhatsApp.</span>
      </div>`}
      ${C.one ? html`<${Field} label="Disponibilité"><div class="seg"><button type="button" class=${f.stock !== "0" ? "on" : ""} onClick=${() => setF(Object.assign({}, f, { stock: "" }))}>Disponible</button><button type="button" class=${f.stock === "0" ? "on" : ""} onClick=${() => setF(Object.assign({}, f, { stock: "0" }))}>${C.out || (loc ? "Déjà loué" : "Vendu")}</button></div><//>`
        : html`<${Field} label="Quantité en stock" hint="Facultatif. À 0, l'annonce affiche « Rupture de stock ». Laissez vide si vous ne suivez pas le stock."><input id="pp-stock" class="input" inputmode="numeric" value=${f.stock} onInput=${set("stock")} placeholder="Ex. 10" /><//>`}
      <${Field} label="Description"><textarea id="pp-desc" class="input" value=${f.description} onInput=${set("description")} placeholder="Tous les détails utiles à l'acheteur…"></textarea><//>
      ${err && html`<span class="err-msg">${err}</span>`}
      <${Busy} on=${busy} cls="btn btn-j btn-block" onClick=${submit}>${edit ? "Enregistrer" : "Mettre en ligne"}<//>
    </div></div>`;
}

/* ===== Version ordinateur (écrans de 1024 px et plus) =====
   Ces composants ne s'affichent que sur ordinateur (isDesk()). Sur téléphone et tablette, rien ne change. */
const DESK_TABS = [["home", "Accueil", "home"], ["network", "Réseau", "users"], ["joyau", "Joyau", ""], ["messages", "Messages", "chat"], ["opps", "Opportunités", "brief"]];
const JOIN_WHAT = { home: "Le fil d'actualité", network: "Le réseau", messages: "La messagerie", opps: "L'espace Opportunités" };
function deskGo(k) { if (k !== "joyau" && !isMember()) { openSheet("join", { what: JOIN_WHAT[k] }); return; } go(k); }

/* Barre du haut Force Chrétienne */
function DeskBar() {
  const u = useUnread();
  const [qq, setQ] = useState("");
  const search = e => { e.preventDefault(); if (!isMember()) { openSheet("join", { what: "Le réseau" }); return; } UI.net = "all"; UI.netq = qq; setQ(""); go("network"); };
  return html`<header class="dk-bar"><div class="dk-in">
    <button class="dk-brand" onClick=${() => deskGo("home")} aria-label="Accueil Force Chrétienne"><${Shield} s=${40} /><span class="brand-name">FORCE CHRÉTIENNE<small>RAYONNER ENSEMBLE</small></span></button>
    <form class="search dk-search" onSubmit=${search}><${Icon} n="search" s=${18} c="#63666F" /><input id="dk-q" class="input" value=${qq} onInput=${e => setQ(e.target.value)} placeholder="Rechercher un membre, un métier, une église…" /></form>
    <nav class="dk-nav" aria-label="Navigation principale">
      ${DESK_TABS.map(([k, label, ic]) => html`<button key=${k} class=${(k === "joyau" ? "dk-joyau " : "") + (UI.tab === k ? "on" : "")} aria-current=${UI.tab === k ? "page" : null} onClick=${() => deskGo(k)}>
        ${k === "joyau" ? html`<span class="jt"><${Bag} s=${22} /></span>` : html`<${Icon} n=${ic} s=${22} w=${UI.tab === k ? 2.3 : 1.9} />`}<span>${label}</span>${k === "messages" && u.msgs ? html`<span class="dot">${u.msgs}</span>` : ""}</button>`)}
      ${isMember() && html`<button onClick=${() => push("notifs")}><${Icon} n="bell" s=${22} /><span>Notifications</span>${u.notifs ? html`<span class="dot">${u.notifs}</span>` : ""}</button>`}
    </nav>
    ${S.me ? html`<button class="dk-me" onClick=${() => isMember() ? push("profile", { id: uid() }) : openShop()} aria-label="Mon compte"><${Avatar} p=${S.me} size=${38} /><span>Moi</span></button>`
      : html`<span class="row" style="gap:8px"><button class="btn btn-line btn-sm" onClick=${() => { S.guest = false; UI.start = "login"; rerender(); }}>Se connecter</button><button class="btn btn-gold btn-sm" onClick=${() => { S.guest = false; UI.start = "signup"; rerender(); }}>Rejoindre</button></span>`}
  </div></header>`;
}

/* Colonne de gauche : ma carte et mes raccourcis */
function DeskMe() {
  const me = S.me;
  const st = useData("dk-stats", async () => {
    const [c, p] = await Promise.all([
      sb.from("connections").select("id", { count: "exact", head: true }).eq("status", "accepted").or("requester.eq." + uid() + ",addressee.eq." + uid()),
      sb.from("posts").select("id", { count: "exact", head: true }).eq("author", uid())
    ]);
    return { conns: c.count || 0, posts: p.count || 0 };
  }).data || { conns: 0, posts: 0 };
  const links = [["user", "Mon profil", () => push("profile", { id: uid() })], ["store", "Ma boutique Joyau", openShop], ["bell", "Notifications", () => push("notifs")], ["brief", "Mes opportunités", () => { UI.opp = "jobs"; go("opps"); }]];
  if (isAdmin()) links.push(["shield", "Espace administrateur", () => push("admin")]);
  return html`<div class="col" style="gap:14px">
    <div class="dk-card dk-mecard">
      <${Cover} p=${me} h=${72} />
      <button class="col" style="align-items:center;gap:6px;border:0;background:none;padding:0 16px 16px;margin-top:-38px;position:relative;width:100%" onClick=${() => push("profile", { id: uid() })}>
        <span style="border:4px solid #fff;border-radius:999px;display:inline-flex"><${Avatar} p=${me} size=${76} /></span>
        <b style="font-size:16.5px;text-align:center">${fullName(me)}<${Verified} s=${15} /></b>
        <span class="small muted center" style="line-height:1.4">${jobLine(me)}</span>
        <span class="tiny muted center">${me.eglise}${me.ville ? " · " + me.ville : ""}</span>
      </button>
      <div class="row" style="border-top:1px solid var(--line);gap:0">
        <button class="dk-num" onClick=${() => { UI.net = "mine"; go("network"); }}><b>${st.conns}</b><span>relations</span></button>
        <button class="dk-num" style="border-left:1px solid var(--line)" onClick=${() => push("profile", { id: uid() })}><b>${st.posts}</b><span>publications</span></button>
      </div>
    </div>
    <div class="dk-card" style="padding:6px 8px">${links.map(([ic, l, fn]) => html`<button key=${l} class="dk-link" onClick=${fn}><span class="ic"><${Icon} n=${ic} s=${18} c="#8E6A1C" /></span>${l}</button>`)}</div>
    <p class="tiny muted" style="padding:0 6px;line-height:1.6">Force Chrétienne · Le réseau des professionnels chrétiens<br />© ${new Date().getFullYear()} · Réalisé par ZEMA Technologies</p>
  </div>`;
}

/* Colonne de droite : suggestions, offres et Joyau */
function DeskRail({ hide }) {
  const conns = useData("conns", fetchConns);
  const mem = useData("members", fetchMembers);
  const jobs = useData("dk-jobs", () => q(sb.from("jobs").select("*").eq("status", "online").order("created_at", { ascending: false }).limit(3)));
  const prods = useData("joyau-strip", () => q(sb.from("products").select("id,name,price,photo_url,kind,price_mode,cat").eq("status", "online").order("created_at", { ascending: false }).limit(8)));
  const evs = useData("ev-rail", () => q(sb.from("events").select("id,title,kind,starts_at,ends_at,mode,place,city").gte("starts_at", new Date(Date.now() - 6 * 3600e3).toISOString()).order("starts_at").limit(3)));
  const sugg = (mem.data || []).filter(m => m.id !== uid() && connState(conns.data, m.id).st === "none").slice(0, 4);
  return html`<div class="col" style="gap:14px">
    ${hide !== "people" && sugg.length > 0 && html`<div class="dk-card"><div class="dk-h"><h3>Membres à découvrir</h3><button class="link" onClick=${() => { UI.net = "all"; go("network"); }}>Voir tout</button></div>
      ${sugg.map(m => html`<div key=${m.id} class="row" style="padding:9px 0;align-items:flex-start">
        <button style="border:0;background:none;padding:0" onClick=${() => push("profile", { id: m.id })}><${Avatar} p=${m} size=${44} /></button>
        <span class="grow col" style="gap:6px;min-width:0"><button style="border:0;background:none;padding:0;text-align:left" onClick=${() => push("profile", { id: m.id })}><b class="small">${fullName(m)}</b><${Verified} s=${13} /><br /><span class="tiny muted">${jobLine(m)}</span></button>
          <button class="btn btn-line btn-sm" style="height:32px;align-self:flex-start;font-size:13px" onClick=${() => connect(m.id)}><${Icon} n="plus" s=${15} w=${2.4} />Se connecter</button></span></div>`)}</div>`}
    ${hide !== "events" && (evs.data || []).length > 0 && html`<div class="dk-card"><div class="dk-h"><h3>Prochains événements</h3><button class="link" onClick=${() => { UI.opp = "events"; go("opps"); }}>Agenda</button></div>
      ${evs.data.map(x => html`<button key=${x.id} class="row" style="gap:10px;padding:8px 0;border:0;background:none;width:100%;text-align:left" onClick=${() => push("event", { id: x.id })}><${EvDate} d=${x.starts_at} /><span class="grow col" style="gap:2px;min-width:0"><b class="small" style="line-height:1.3">${x.title}</b><span class="tiny muted">${hm(x.starts_at)} · ${evPlace(x) || x.kind}</span></span></button>`)}</div>`}
    ${hide !== "jobs" && (jobs.data || []).length > 0 && html`<div class="dk-card"><div class="dk-h"><h3>Offres d'emploi</h3><button class="link" onClick=${() => { UI.opp = "jobs"; go("opps"); }}>Toutes</button></div>
      ${jobs.data.map(j => html`<button key=${j.id} class="dk-job" onClick=${() => openSheet("job", { j })}><span class="logo-sq" style="width:40px;height:40px;background:var(--ink);font-size:14px">${initials(j.company)}</span><span class="grow" style="min-width:0"><b class="small">${j.title}</b><br /><span class="tiny muted">${j.company} · ${j.place}</span><br /><span class="pill pill-gold" style="margin-top:4px;height:20px;font-size:11px">${j.contract}</span></span></button>`)}</div>`}
    ${(prods.data || []).length > 0 && html`<div class="dk-card j-scope"><div class="dk-h"><${JoyauLogo} slogan=${false} /><button class="link" onClick=${() => go("joyau")}>La boutique</button></div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">${prods.data.slice(0, 4).map(p => html`<button key=${p.id} class="pcard" style="padding:5px;gap:4px" onClick=${() => push("product", { id: p.id })}><span class="ph" style="height:96px">${p.photo_url ? html`<img class="photo" src=${p.photo_url} alt=${p.name} loading="lazy" />` : html`<${ServiceVisual} p=${p} />`}</span><span class="nm" style="font-size:12.5px;min-height:0;-webkit-line-clamp:1">${p.name}</span><span class="pr" style="font-size:14px">${priceLabel(p)}</span></button>`)}</div></div>`}
  </div>`;
}

/* Page Force Chrétienne sur ordinateur : 3 colonnes */
function DeskPage({ tab }) {
  if (tab === "messages") return html`<div class="dk-wrap"><${DeskMessages} /></div>`;
  const center = tab === "home" ? html`<${HomeTab} />` : tab === "network" ? html`<${NetworkTab} />` : html`<${OppsTab} />`;
  return html`<div class="dk-wrap dk-3">
    <aside class="dk-side"><${DeskMe} /></aside>
    <section class=${"dk-center" + (tab === "home" ? " dk-feed" : " dk-card")}>${tab !== "home" && html`<h1 class="dk-title">${tab === "network" ? "Mon réseau" : "Opportunités"}</h1>`}${center}</section>
    <aside class="dk-side"><${DeskRail} hide=${tab === "network" ? "people" : tab === "opps" ? "jobs" : ""} /></aside>
  </div>`;
}

/* Messagerie : liste à gauche, conversation à droite */
function DeskMessages() {
  return html`<div class="dk-card dk-msgs">
    <div class="dk-msgs-list"><h1 class="dk-title">Messagerie</h1><${MessagesTab} /></div>
    <div class="dk-msgs-chat">${UI.dkChat ? html`<${Chat} key=${UI.dkChat} id=${UI.dkChat} inline />` : html`<div class="empty" style="height:100%;justify-content:center"><span style="width:84px;height:84px;border-radius:26px;background:var(--gold-soft);display:flex;align-items:center;justify-content:center"><${Icon} n="chat" s=${40} c="#8E6A1C" /></span><b style="color:var(--ink);font-size:18px">Vos conversations</b><span class="small">Choisissez une conversation à gauche, ou écrivez à un membre.</span><button class="btn btn-ink btn-sm" onClick=${() => openSheet("newMsg")}>Nouveau message</button></div>`}</div>
  </div>`;
}

/* Joyau : flèches des bannières et pied de page */
function JoyauFooter() {
  return html`<footer class="j-foot"><div class="j-foot-in">
    <div class="col" style="gap:12px;max-width:320px"><button class="j-home" aria-label="Accueil Joyau" onClick=${joyauHome}><span class="j-logo"><span class="sq"><${Bag} s=${28} /></span><span><b style="color:#fff">joyau</b><small style="color:var(--j-yellow)">ICI, ON VEND TOUT</small></span></span></button><span class="small" style="color:#C7D4F0;line-height:1.6">${JOYAU_MODE ? "Achetez auprès de vendeurs de confiance et commandez directement sur WhatsApp." : "La boutique de Force Chrétienne : achetez auprès de vendeurs de confiance et commandez directement sur WhatsApp."}</span></div>
    <div class="col" style="gap:9px"><b>Acheter</b>${["Immobilier", "Gastronomie", "Mode", "Services"].map(c => html`<button key=${c} class="j-foot-l" onClick=${() => { UI.jcat = c; rerender(); try { window.scrollTo(0, 0); } catch (e) {} }}>${c === "Services" ? "Prestations de services" : c}</button>`)}</div>
    <div class="col" style="gap:9px"><b>Vendre</b><button class="j-foot-l" onClick=${openShop}>Ouvrir ma boutique</button><button class="j-foot-l" onClick=${openShop}>Espace vendeur</button><span class="small" style="color:#C7D4F0">Gratuit et sans commission</span></div>
    ${JOYAU_MODE ? html`<div class="col" style="gap:9px"><b>Mon espace</b><button class="j-foot-l" onClick=${() => push("favs")}>Mes favoris</button><button class="j-foot-l" onClick=${installJoyau}>Installer l'application</button></div>`
      : html`<div class="col" style="gap:9px"><b>Force Chrétienne</b><button class="j-foot-l" onClick=${() => deskGo("home")}>Le réseau des professionnels chrétiens</button><button class="j-foot-l" onClick=${() => push("favs")}>Mes favoris</button></div>`}
  </div><div class="j-foot-b">© ${new Date().getFullYear()} Joyau${JOYAU_MODE ? "" : " · Force Chrétienne"} · Paiement et livraison à convenir directement avec le vendeur.</div></footer>`;
}

/* ===== Profil, installation, administration, navigation ===== */
function MyProfile() {
  const me = S.me;
  const stats = useData("my-stats", async () => {
    const [c, p, pr] = await Promise.all([
      sb.from("connections").select("id", { count: "exact", head: true }).eq("status", "accepted").or("requester.eq." + uid() + ",addressee.eq." + uid()),
      sb.from("posts").select("id", { count: "exact", head: true }).eq("author", uid()),
      sb.from("products").select("id", { count: "exact", head: true }).eq("owner", uid())
    ]);
    return { conns: c.count || 0, posts: p.count || 0, prods: pr.count || 0 };
  });
  const posts = useData("posts-of:" + uid(), () => q(sb.from("posts").select(POST_SEL).eq("author", uid()).order("created_at", { ascending: false }).limit(20)));
  const st = stats.data || { conns: 0, posts: 0, prods: 0 };
  const [busy, setBusy] = useState(false);
  const changePhoto = async e => {
    const f = e.target.files[0]; if (!f) return;
    setBusy(true);
    try { const b = await compress(f, 500); const url = publicUrl("avatars", await uploadFile("avatars", b, "photo")); await q(sb.from("profiles").update({ photo_url: url }).eq("id", uid())); await loadMe(); refresh(); toast("Photo de profil mise à jour."); }
    catch (x) { fail(x); }
    setBusy(false);
  };
  const age = me.naissance ? Math.floor((Date.now() - new Date(me.naissance).getTime()) / 31557600000) : null;
  return html`<div class="overlay">
    <${OvHead} title="Mon profil" />
    <${Cover} p=${me} edit />
    <div style="padding:0 16px;margin-top:-50px;position:relative" class="col">
      <label for="me-photo" style="position:relative;align-self:flex-start;cursor:pointer;border:4px solid #fff;border-radius:999px" aria-label="Changer ma photo">
        <${Avatar} p=${me} size=${96} />
        <span style="position:absolute;right:-2px;bottom:-2px;width:34px;height:34px;border-radius:999px;background:var(--ink);border:3px solid #fff;display:flex;align-items:center;justify-content:center">${busy ? html`<span class="spin sm" style="border-color:#fff;border-top-color:transparent"></span>` : html`<${Icon} n="camera" s=${16} c="#fff" />`}</span>
        <input id="me-photo" type="file" accept="image/*" class="sr" onChange=${changePhoto} />
      </label>
      <h2 style="font-size:24px">${fullName(me)}<${Verified} s=${18} />${isAdmin() && html` <span class="pill pill-gold" style="vertical-align:4px">Admin</span>`}</h2>
      <p class="muted">${me.profession}${me.secteur ? " · " + me.secteur : ""}</p>
      ${me.bio && html`<p style="line-height:1.55;font-size:14.5px">${me.bio}</p>`}
      <div class="col small" style="gap:7px;margin-top:2px">
        ${me.entreprise && html`<span class="row" style="gap:8px"><${Icon} n="brief" s=${17} c="#8E6A1C" />${me.entreprise}</span>`}
        <span class="row" style="gap:8px"><${Icon} n="church" s=${17} c="#8E6A1C" />${me.eglise}, ${me.assemblee}</span>
        ${me.ville && html`<span class="row" style="gap:8px"><${Icon} n="pin" s=${17} c="#8E6A1C" />${me.ville}</span>`}
        ${(me.whatsapp || me.tel) && html`<span class="row" style="gap:8px"><${Icon} n="phone" s=${17} c="#8E6A1C" />${me.whatsapp || me.tel}</span>`}
        <span class="row" style="gap:8px"><${Icon} n="mail" s=${17} c="#8E6A1C" />${S.session.user.email}</span>
      </div>
      <div class="row" style="gap:8px;margin-top:10px"><div class="stat"><b>${st.conns}</b><span>relations</span></div><div class="stat"><b>${st.posts}</b><span>publications</span></div><div class="stat"><b>${st.prods}</b><span>annonces Joyau</span></div></div>
      <button class="btn btn-ink btn-block" style="margin-top:6px" onClick=${() => push("editProfile")}><${Icon} n="edit" s=${18} />Modifier mon profil</button>
    </div>
    <div class="ov-body" style="padding-top:12px">
      <button class="menu-row" onClick=${openShop}><span class="ic" style="background:#FFC93C"><${Bag} s=${24} /></span><span class="grow">Ma boutique Joyau<br /><span class="tiny muted" style="font-weight:500">Vendre aux acheteurs de Joyau</span></span><${Icon} n="arrow" s=${18} c="#63666F" /></button>
      <button class="menu-row" onClick=${() => push("favs")}><span class="ic"><${Icon} n="heart" s=${19} /></span><span class="grow">Mes favoris Joyau</span><${Icon} n="arrow" s=${18} c="#63666F" /></button>
      <button class="menu-row" onClick=${() => push("pushSettings")}><span class="ic"><${Icon} n="bell" s=${19} /></span><span class="grow">Notifications sur ce téléphone</span><${Icon} n="arrow" s=${18} c="#63666F" /></button>
      <button class="menu-row" onClick=${() => push("install")}><span class="ic"><${Icon} n="download" s=${19} /></span><span class="grow">Installer l'application</span><${Icon} n="arrow" s=${18} c="#63666F" /></button>
      ${isAdmin() && html`<button class="menu-row" onClick=${() => push("admin")}><span class="ic" style="background:var(--gold-soft)"><${Icon} n="shield" s=${19} c="#8E6A1C" /></span><span class="grow">Espace administrateur<br /><span class="tiny muted" style="font-weight:500">Adhésions, offres d'emploi, annonces</span></span><${Icon} n="arrow" s=${18} c="#63666F" /></button>`}
      <button class="menu-row" onClick=${() => push("password")}><span class="ic"><${Icon} n="lock" s=${19} /></span><span class="grow">Changer mon mot de passe</span><${Icon} n="arrow" s=${18} c="#63666F" /></button>
      <button class="menu-row" onClick=${signOut}><span class="ic"><${Icon} n="logout" s=${19} /></span><span class="grow">Se déconnecter</span></button>
      <button class="menu-row" style="color:#B91C1C" onClick=${() => openSheet("confirm", { title: "Supprimer votre compte ?", text: "Votre profil, vos publications, vos messages et votre boutique Joyau seront effacés. Cette action est définitive.", ok: "Supprimer mon compte", fn: async () => { await q(sb.rpc("delete_my_account")); await signOut(); toast("Votre compte a été supprimé."); } })}><span class="ic" style="background:var(--danger-soft)"><${Icon} n="trash" s=${19} c="#B91C1C" /></span><span class="grow">Supprimer mon compte</span></button>
      ${(posts.data || []).length > 0 && html`<div class="section-title"><h2>Mes publications</h2></div>${posts.data.map(p => html`<${PostCard} key=${p.id} p=${p} />`)}`}
    </div>
  </div>`;
}

function EditProfile() {
  const me = S.me;
  const [f, setF] = useState({ nom: me.nom, prenoms: me.prenoms, profession: me.profession, secteur: me.secteur || "", entreprise: me.entreprise || "", bio: me.bio || "", eglise: me.eglise, assemblee: me.assemblee, ville: me.ville || "", tel: me.tel || "", whatsapp: me.whatsapp || "" });
  const [err, setErr] = useState(""); const [busy, setBusy] = useState(false);
  const set = k => e => setF(Object.assign({}, f, { [k]: e.target.value }));
  const saveP = async () => {
    if (!f.nom.trim() || !f.prenoms.trim() || !f.profession.trim() || !f.secteur.trim() || !f.eglise.trim() || !f.assemblee.trim() || !f.tel.trim()) { setErr("Nom, prénoms, profession, domaine d'activité, église, assemblée et téléphone sont obligatoires."); return; }
    if (f.tel.replace(/\D/g, "").length < 8) { setErr("Numéro de téléphone incomplet."); return; }
    setBusy(true);
    try { const row = {}; for (const k in f) row[k] = f[k].trim(); row.nom = row.nom.toUpperCase(); await q(sb.from("profiles").update(row).eq("id", uid())); await loadMe(); back(); refresh(); toast("Profil enregistré."); }
    catch (e) { fail(e); }
    setBusy(false);
  };
  return html`<div class="overlay"><${OvHead} title="Modifier mon profil" />
    <div class="ov-body col" style="gap:14px">
      <div class="row" style="gap:10px;align-items:flex-start"><div class="grow"><${Field} label="Nom" req><input id="ep-nom" class="input" value=${f.nom} onInput=${set("nom")} /><//></div><div class="grow"><${Field} label="Prénoms" req><input id="ep-prenoms" class="input" value=${f.prenoms} onInput=${set("prenoms")} /><//></div></div>
      <${Field} label="Profession" req><input id="ep-prof" class="input" value=${f.profession} onInput=${set("profession")} placeholder="Ex. Entrepreneur, Comptable, Médecin" /><//>
      <${Field} label="Domaine d'activité" req hint="Précisez votre domaine : un entrepreneur dans quoi ? Choisissez dans la liste ou écrivez-le."><${SecteurInput} id="ep-secteur" value=${f.secteur} onInput=${set("secteur")} /><//>
      <${Field} label="Entreprise / Administration"><input id="ep-ent" class="input" value=${f.entreprise} onInput=${set("entreprise")} /><//>
      <${Field} label="Présentation"><textarea id="ep-bio" class="input" value=${f.bio} onInput=${set("bio")} placeholder="Quelques mots sur vous et votre métier"></textarea><//>
      <${Field} label="Église" req><input id="ep-eglise" class="input" value=${f.eglise} onInput=${set("eglise")} /><//>
      <${Field} label="Assemblée" req><input id="ep-ass" class="input" value=${f.assemblee} onInput=${set("assemblee")} /><//>
      <${Field} label="Ville"><input id="ep-ville" class="input" value=${f.ville} onInput=${set("ville")} /><//>
      <${Field} label="Téléphone" req><input id="ep-tel" class="input" inputmode="tel" value=${f.tel} onInput=${set("tel")} /><//>
      <${Field} label="WhatsApp" hint="Visible par vos relations uniquement."><input id="ep-wa" class="input" inputmode="tel" value=${f.whatsapp} onInput=${set("whatsapp")} /><//>
      ${err && html`<span class="err-msg">${err}</span>`}
      <${Busy} on=${busy} onClick=${saveP}>Enregistrer<//>
    </div></div>`;
}
function ChangePassword() {
  const [pw, setPw] = useState(""); const [pw2, setPw2] = useState(""); const [err, setErr] = useState(""); const [busy, setBusy] = useState(false);
  const submit = async () => {
    if (pw.length < 8) { setErr("8 caractères minimum."); return; }
    if (pw !== pw2) { setErr("Les deux mots de passe ne correspondent pas."); return; }
    setBusy(true);
    try { await q(sb.auth.updateUser({ password: pw })); back(); toast("Mot de passe modifié."); } catch (e) { setErr(errText(e)); }
    setBusy(false);
  };
  return html`<div class="overlay"><${OvHead} title="Changer mon mot de passe" /><div class="ov-body col" style="gap:14px">
    <${Field} label="Nouveau mot de passe" hint="8 caractères minimum"><input id="cp-1" class="input" type="password" autocomplete="new-password" value=${pw} onInput=${e => setPw(e.target.value)} /><//>
    <${Field} label="Confirmer"><input id="cp-2" class="input" type="password" autocomplete="new-password" value=${pw2} onInput=${e => setPw2(e.target.value)} /><//>
    ${err && html`<span class="err-msg">${err}</span>`}
    <${Busy} on=${busy} onClick=${submit}>Enregistrer<//>
  </div></div>`;
}

function PushSettings() {
  const [st, setSt] = useState("…"); const [busy, setBusy] = useState(false);
  const reload = () => pushState().then(setSt);
  useEffect(() => { reload(); }, []);
  const off = async () => { setBusy(true); try { await disablePush(); toast("Notifications désactivées sur ce téléphone."); } catch (e) { fail(e); } setBusy(false); reload(); };
  const test = async () => { try { const reg = await navigator.serviceWorker.ready; await reg.showNotification("Force Chrétienne", { body: "Les notifications fonctionnent sur ce téléphone.", icon: "/icon-192.png" }); } catch (e) { toast("Impossible d'afficher la notification de test."); } };
  return html`<div class="overlay"><${OvHead} title="Notifications" />
    <div class="ov-body col" style="gap:14px">
      <p class="muted" style="line-height:1.55">Vous êtes prévenu sur ce téléphone pour : les nouveaux messages, les invitations et nouvelles relations, les commentaires et j'aime sur vos publications, les candidatures à vos offres, la validation de vos offres et de votre adhésion${isAdmin() ? ", et (administrateur) les adhésions et offres à valider" : ""}.</p>
      ${st === "on" ? html`<div class="feature" style="background:var(--ok-soft)"><span class="ic"><${Icon} n="check" c="#15803D" /></span><span><b style="color:#15803D">Activées sur ce téléphone</b><br /><span class="small muted">Chaque appareil s'active séparément.</span></span></div>
        <button class="btn btn-line btn-block" onClick=${test}>Envoyer une notification de test</button>
        <${Busy} on=${busy} cls="btn btn-ghost btn-block" onClick=${off}>Désactiver sur ce téléphone<//>`
        : html`<${PushCard} onDone=${reload} />`}
    </div></div>`;
}

/* ---------- Installation (PWA) ---------- */
let INSTALL_EVT = null;
addEventListener("beforeinstallprompt", e => { e.preventDefault(); INSTALL_EVT = e; rerender(); });
function Install() {
  const [os, setOs] = useState(/iPhone|iPad|iPod/.test(navigator.userAgent) ? "ios" : "android");
  const step = (n, t) => html`<div class="row" style="align-items:flex-start;gap:12px"><span class="logo-sq" style="width:34px;height:34px;border-radius:11px;background:var(--gold);color:var(--ink);font-size:15px">${n}</span><span style="line-height:1.5;padding-top:6px">${t}</span></div>`;
  const host = location.host;
  return html`<div class="overlay"><${OvHead} title="Installer l'application" />
    <div class="ov-body col" style="gap:16px">
      <div class="row card" style="background:var(--soft);border:0"><span style="width:64px;height:64px;border-radius:18px;background:#fff;display:flex;align-items:center;justify-content:center;box-shadow:0 6px 16px rgba(35,38,45,.1)"><${Shield} s=${46} /></span><span class="grow"><b style="font-family:var(--f-brand);letter-spacing:1px">FORCE CHRÉTIENNE</b><br /><span class="small muted">Gratuite · s'installe en 10 secondes, sans passer par un store</span></span></div>
      ${isStandalone() ? html`<div class="demo-note" style="background:var(--ok-soft);color:var(--ok)"><b>L'application est déjà installée</b> sur cet appareil.</div>`
        : INSTALL_EVT && html`<button class="btn btn-gold btn-block" style="height:54px" onClick=${async () => { INSTALL_EVT.prompt(); try { await INSTALL_EVT.userChoice; } catch (e) {} INSTALL_EVT = null; rerender(); }}><${Icon} n="download" s=${20} />Installer maintenant</button>`}
      <div class="seg"><button class=${os === "android" ? "on" : ""} onClick=${() => setOs("android")}>Android</button><button class=${os === "ios" ? "on" : ""} onClick=${() => setOs("ios")}>iPhone</button></div>
      ${os === "android" ? html`<div class="col" style="gap:14px">${step(1, html`Ouvrez <b>${host}</b> dans <b>Chrome</b>.`)}${step(2, html`Touchez <b>Installer</b> en bas de l'écran, ou le menu <b>⋮</b> puis <b>Installer l'application</b>.`)}${step(3, html`L'icône Force Chrétienne apparaît sur votre écran d'accueil.`)}</div>`
        : html`<div class="col" style="gap:14px">${step(1, html`Ouvrez <b>${host}</b> dans <b>Safari</b>.`)}${step(2, html`Touchez le bouton <b>Partager</b> (le carré avec une flèche vers le haut).`)}${step(3, html`Choisissez <b>Sur l'écran d'accueil</b>, puis <b>Ajouter</b>.`)}${step(4, html`Ouvrez ensuite l'application depuis son icône.`)}</div>`}
    </div></div>`;
}

/* ---------- Administration ---------- */
function Admin() {
  const [t, setT0] = useState(UI.adminTab || "members"); const setT = k => { UI.adminTab = k; setT0(k); };
  const stats = useData("admin-stats", () => q(sb.rpc("admin_stats")));
  const st = stats.data || {};
  return html`<div class="overlay wide"><${OvHead} title="Espace administrateur" />
    <div class="ov-body col" style="gap:14px">
      <div class="row" style="gap:8px"><div class="stat"><b>${st.members || 0}</b><span>membres</span></div><div class="stat"><b>${st.pending || 0}</b><span>adhésions</span></div><div class="stat"><b>${st.jobs_pending || 0}</b><span>offres à valider</span></div></div>
      <div class="row" style="gap:8px"><div class="stat"><b>${st.shops || 0}</b><span>boutiques</span></div><div class="stat"><b>${st.shops_pending || 0}</b><span>boutiques à valider</span></div><div class="stat"><b>${st.products || 0}</b><span>annonces Joyau</span></div></div>
      <div class="row" style="gap:8px"><div class="stat"><b>${st.sellers || 0}</b><span>vendeurs Joyau</span></div><div class="stat"><b>${st.reports || 0}</b><span>signalements</span></div></div>
      <div class="seg seg-wrap">${[["members", "Adhésions"], ["jobs", "Emplois"], ["shops", "Boutiques" + (st.shops_pending || st.reports ? " •" : "")], ["joyau", "Annonces"], ["feat", "Bannières"], ["all", "Comptes"]].map(([k, l]) => html`<button key=${k} class=${t === k ? "on" : ""} onClick=${() => setT(k)}>${l}</button>`)}</div>
      ${t === "members" ? html`<${AdminMembers} />` : t === "jobs" ? html`<${AdminJobs} />` : t === "shops" ? html`<${AdminShops} />` : t === "joyau" ? html`<${AdminJoyau} />` : t === "feat" ? html`<${AdminFeatured} />` : html`<${AdminAll} />`}
    </div></div>`;
}
function Candidate({ k }) {
  const [carte, setCarte] = useState(null); const [busy, setBusy] = useState("");
  const isPdf = /\.pdf$/i.test(k.carte_path || "");
  const view = async () => {
    if (carte) { setCarte(null); return; }
    if (!k.carte_path) { toast("Aucune carte envoyée."); return; }
    try { setCarte({ recto: await signedUrl("cards", k.carte_path), verso: k.carte_verso_path ? await signedUrl("cards", k.carte_verso_path) : "" }); } catch (e) { fail(e); }
  };
  const decide = async st => { setBusy(st); try { await q(sb.from("profiles").update({ status: st }).eq("id", k.id)); toast(st === "active" ? fullName(k) + " est maintenant membre." : "Adhésion refusée. Le demandeur est prévenu."); refresh(); } catch (e) { fail(e); } setBusy(""); };
  return html`<div class="card col" style="gap:10px">
    <span class="row"><${Avatar} p=${k} size=${48} /><span class="grow"><b>${fullName(k)}</b><br /><span class="small muted">${jobLine(k)}${k.ville ? " · " + k.ville : ""}</span></span><span class="tiny muted">${ago(k.created_at)}</span></span>
    <span class="small" style="line-height:1.6"><b>Église :</b> ${k.eglise}<br /><b>Assemblée :</b> ${k.assemblee}${k.naissance ? html`<br /><b>Né(e) le :</b> ${k.naissance.split("-").reverse().join("/")}` : ""}<br /><b>E-mail :</b> ${k.mail}${k.whatsapp ? html`<br /><b>WhatsApp :</b> ${k.whatsapp}` : ""}</span>
    <button class="btn btn-line btn-sm" onClick=${view}><${Icon} n=${isPdf ? "file" : "card"} s=${17} />${carte ? "Masquer" : "Voir"} la carte de membre${isPdf ? " (PDF)" : ""}</button>
    ${carte && isPdf && html`<a class="btn btn-ink btn-sm" href=${carte.recto} target="_blank" rel="noopener"><${Icon} n="file" s=${16} />Ouvrir le PDF de la carte</a><span class="tiny muted center">Le PDF doit contenir le recto et le verso.</span>`}
    ${carte && !isPdf && html`<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px">
      ${[["Recto", carte.recto], ["Verso", carte.verso]].map(([l, u]) => html`<div key=${l} class="col" style="gap:4px"><span class="tiny bold muted">${l}</span>${u ? html`<a href=${u} target="_blank" rel="noopener" title="Agrandir"><img src=${u} alt=${l + " de la carte de " + fullName(k)} style="width:100%;aspect-ratio:3/2;object-fit:cover;border-radius:12px;border:1px solid var(--line);display:block" /></a>` : html`<span class="small muted" style="aspect-ratio:3/2;border-radius:12px;background:var(--soft);display:flex;align-items:center;justify-content:center;text-align:center;padding:8px">Non fourni (ancienne inscription)</span>`}</div>`)}
    </div><span class="tiny muted center">Touchez une photo pour l'agrandir.</span>`}
    <span class="row" style="gap:8px"><${Busy} on=${busy === "active"} cls="btn btn-gold btn-sm grow" onClick=${() => decide("active")}><${Icon} n="check" s=${17} w=${2.6} />Valider<//><${Busy} on=${busy === "refused"} cls="btn btn-danger btn-sm grow" onClick=${() => decide("refused")}>Refuser<//></span>
  </div>`;
}
function AdminMembers() {
  const c = useData("admin-pending", () => q(sb.from("profiles").select("*").eq("status", "pending").order("created_at")));
  return html`<div class="col">${c.loading && !c.data && html`<${Loading} />`}${(c.data || []).map(k => html`<${Candidate} key=${k.id} k=${k} />`)}${!c.loading && !(c.data || []).length && html`<${Empty} icon="shield" title="Aucune adhésion en attente" />`}</div>`;
}
function AdminJobs() {
  const j = useData("admin-jobs", () => q(sb.from("jobs").select("*, a:profiles!jobs_author_fkey(" + PROFILE_COLS + ")").eq("status", "pending").order("created_at")));
  const decide = async (x, st) => { try { await q(sb.from("jobs").update({ status: st }).eq("id", x.id)); toast(st === "online" ? "Offre publiée." : "Offre refusée."); refresh(); } catch (e) { fail(e); } };
  return html`<div class="col">${j.loading && !j.data && html`<${Loading} />`}
    ${(j.data || []).map(x => html`<div key=${x.id} class="card col" style="gap:8px"><b>${x.title}</b><span class="small muted">${x.company} · ${x.place} · ${x.contract} · ${x.salary}</span><p class="small" style="line-height:1.5;white-space:pre-wrap">${x.description}</p><span class="tiny muted">Proposée par ${fullName(x.a)} · ${ago(x.created_at)}</span>
      <span class="row" style="gap:8px"><button class="btn btn-gold btn-sm grow" onClick=${() => decide(x, "online")}>Publier</button><button class="btn btn-danger btn-sm grow" onClick=${() => decide(x, "refused")}>Refuser</button></span></div>`)}
    ${!j.loading && !(j.data || []).length && html`<${Empty} icon="brief" title="Aucune offre à valider" />`}</div>`;
}
/* Bannières de la page d'accueil Joyau : principale et publicitaire */
function AdminBanners({ slot, label, where }) {
  const bd = useData("banners", fetchBanners);
  const list = (bd.data || []).filter(b => b.slot === slot), today = new Date().toISOString().slice(0, 10), nLive = list.filter(b => b.active && !(b.ends_at && b.ends_at < today)).length;
  const upd = async (b, row, msg) => { try { await q(sb.from("banners").update(row).eq("id", b.id)); if (msg) toast(msg); refresh(); } catch (e) { fail(e); } };
  const move = async (i, dir) => { const j = i + dir; if (j < 0 || j >= list.length) return; try { await q(sb.from("banners").update({ position: j }).eq("id", list[i].id)); await q(sb.from("banners").update({ position: i }).eq("id", list[j].id)); refresh(); } catch (e) { fail(e); } };
  return html`<div class="card col" style="gap:10px">
    <div class="row" style="justify-content:space-between"><b style="font-family:var(--f-head);font-size:17px">${label}</b><span class="pill pill-grey">${nLive} diapositive${nLive > 1 ? "s" : ""} en ligne</span></div>
    <span class="small muted" style="margin-top:-6px">${where}</span>
    ${list.map((b, i) => { const th = THEMES[b.theme] || THEMES.nuit, exp = b.ends_at && b.ends_at < today;
      return html`<div key=${b.id} class="list-row" style="align-items:flex-start">
        <span style=${"width:84px;height:56px;border-radius:12px;overflow:hidden;flex:none;display:flex;align-items:center;justify-content:center;background:" + th.bg}>${b.image_url ? html`<img src=${b.image_url} alt="" style="width:100%;height:100%;object-fit:cover;opacity:.9" />` : ""}</span>
        <span class="grow col" style="gap:4px;min-width:0"><span class="tiny bold" style="color:var(--gold-ink)">${b.tag}</span><b class="small">${i + 1}. ${b.title}</b><span class="tiny muted">${b.text}</span>
          <span class="row" style="gap:6px;flex-wrap:wrap">${!b.active && html`<span class="pill pill-grey">Masquée</span>`}${exp && html`<span class="pill pill-warn">Période terminée</span>`}${b.ends_at && !exp && html`<span class="pill pill-j">Jusqu'au ${b.ends_at.split("-").reverse().join("/")}</span>`}</span>
          <span class="row" style="gap:12px;flex-wrap:wrap;margin-top:2px"><button class="link" style="font-size:13px" onClick=${() => push("bannerForm", { slot, edit: b })}>Modifier</button><button class="link" style="font-size:13px" onClick=${() => upd(b, { active: !b.active }, b.active ? "Diapositive masquée." : "Diapositive remise en ligne.")}>${b.active ? "Masquer" : "Remettre en ligne"}</button><button class="link" style="font-size:13px;color:#B91C1C" onClick=${() => openSheet("confirm", { title: "Supprimer cette diapositive ?", text: "« " + b.title + " » sera retirée définitivement de la bannière.", ok: "Supprimer", fn: async () => { await q(sb.from("banners").delete().eq("id", b.id)); toast("Diapositive supprimée."); } })}>Supprimer</button></span></span>
        <span class="col" style="gap:4px"><button class="icon-btn" style="width:32px;height:32px" aria-label="Monter" disabled=${i === 0} onClick=${() => move(i, -1)}><span style="display:inline-flex;transform:rotate(90deg)"><${Icon} n="back" s=${16} /></span></button><button class="icon-btn" style="width:32px;height:32px" aria-label="Descendre" disabled=${i === list.length - 1} onClick=${() => move(i, 1)}><span style="display:inline-flex;transform:rotate(-90deg)"><${Icon} n="back" s=${16} /></span></button></span>
      </div>`; })}
    ${!bd.loading && !list.length && html`<span class="small muted">Aucune diapositive : la bannière est masquée sur Joyau.</span>`}
    <button class="btn btn-line btn-sm" style="align-self:flex-start" onClick=${() => push("bannerForm", { slot })}><${Icon} n="plus" s=${16} w=${2.4} />Ajouter une diapositive</button>
  </div>`;
}
function BannerForm({ slot, edit }) {
  const e0 = edit || {};
  const [f, setF] = useState({ layout: e0.layout || "full", focus: e0.focus || "center", tag: e0.tag || "", title: e0.title || "", text: e0.text || "", theme: e0.theme || "nuit", btn_label: e0.btn_label || "Voir", action_type: e0.action_type || "cat", action_value: e0.action_value || "Tout", ends_at: e0.ends_at || "" });
  const [img, setImg] = useState(null); const [prev, setPrev] = useState(e0.image_url || "");
  const [pq, setPq] = useState(""); const [err, setErr] = useState(""); const [busy, setBusy] = useState(false);
  const prods = useData("admin-feat-products", () => q(sb.from("products").select("id,name,price,photo_url,kind,price_mode,cat,specs,stock,status,views,clicks,shops(name,city)").eq("status", "online").order("created_at", { ascending: false }).limit(500)));
  const set = k => e => setF(Object.assign({}, f, { [k]: e.target.value }));
  const chosen = f.action_type === "product" ? (prods.data || []).find(p => p.id === f.action_value) : null;
  const found = pq.trim().length >= 2 ? (prods.data || []).filter(p => [p.name, p.cat, (p.shops || {}).name].join(" ").toLowerCase().includes(pq.toLowerCase().trim())).slice(0, 6) : [];
  const save = async () => {
    if (!f.title.trim()) { setErr("Indiquez un titre."); return; }
    if (!img && !prev) { setErr("Ajoutez une image."); return; }
    if (f.action_type === "product" && !f.action_value) { setErr("Choisissez l'article vers lequel le bouton mène."); return; }
    setBusy(true);
    try {
      const image_url = img ? publicUrl("products", await uploadFile("products", img, "banniere")) : e0.image_url;
      const row = { slot, layout: f.layout, focus: f.focus, tag: f.tag.trim().toUpperCase(), title: f.title.trim(), text: f.text.trim(), theme: f.theme, btn_label: f.btn_label.trim() || "Voir", action_type: f.action_type, action_value: f.action_type === "cat" || f.action_type === "product" ? f.action_value : "", ends_at: f.ends_at || null, image_url };
      if (edit) await q(sb.from("banners").update(row).eq("id", edit.id));
      else await q(sb.from("banners").insert(Object.assign({ position: ((CACHE.banners || []).filter(b => b.slot === slot).length) }, row)));
      back(); refresh(); toast(edit ? "Diapositive modifiée." : "Diapositive ajoutée à la bannière.");
    } catch (x) { fail(x); }
    setBusy(false);
  };
  const preview = bannerSlide(Object.assign({}, f, { image_url: prev }));
  return html`<div class="overlay j-scope"><${OvHead} title=${(edit ? "Modifier" : "Nouvelle") + " diapositive · " + (slot === "hero" ? "Bannière principale" : "Bannière publicitaire")} />
    <div class="ov-body col" style="gap:14px">
      <span class="small bold">Aperçu</span>
      <${Slider} key=${JSON.stringify(f) + prev} slides=${[preview]} />
      <${Field} label="Image" req hint="Utilisez une photo horizontale (paysage), idéalement 1600 × 700 pixels, avec le sujet bien visible."><${Upload} id="bn-img" icon="photo" label="Choisir une image" sub="Photo du produit ou de la thématique" preview=${prev} max=${1800} onFile=${(b, u) => { setImg(b); setPrev(u); }} /><//>
      <${Field} label="Affichage de l'image"><div class="seg">${[["full", "Plein écran"], ["cadre", "Encadrée"]].map(([k, l]) => html`<button type="button" key=${k} class=${f.layout === k ? "on" : ""} onClick=${() => setF(Object.assign({}, f, { layout: k }))}>${l}</button>`)}</div><//>
      ${f.layout === "full" && html`<${Field} label="Partie de la photo à garder visible" hint="Sur téléphone, la bannière est plus étroite : la photo est recadrée autour de cette partie."><div class="seg">${[["left", "Gauche"], ["center", "Centre"], ["right", "Droite"]].map(([k, l]) => html`<button type="button" key=${k} class=${f.focus === k ? "on" : ""} onClick=${() => setF(Object.assign({}, f, { focus: k }))}>${l}</button>`)}</div><//>`}
      <${Field} label="Étiquette" hint="Petit mot en haut, ex. NOUVEAU, PROMO, MODE."><input id="bn-tag" class="input" value=${f.tag} onInput=${set("tag")} placeholder="NOUVEAU" /><//>
      <${Field} label="Titre" req><input id="bn-title" class="input" value=${f.title} onInput=${set("title")} placeholder="Ex. Le goût du pays, commandé en un message." /><//>
      <${Field} label="Texte"><input id="bn-text" class="input" value=${f.text} onInput=${set("text")} placeholder="Ex. Attiéké, bissap, gâteaux maison" /><//>
      <${Field} label="Couleur"><div class="row" style="gap:8px;flex-wrap:wrap">${Object.keys(THEMES).map(k => html`<button type="button" key=${k} class=${"opt" + (f.theme === k ? " on" : "")} style="display:inline-flex;gap:8px;align-items:center" onClick=${() => setF(Object.assign({}, f, { theme: k }))}><span style=${"width:18px;height:18px;border-radius:6px;border:1px solid #0001;background:" + THEMES[k].bg}></span>${THEMES[k].n}</button>`)}</div><//>
      <${Field} label="Le bouton mène vers"><select id="bn-act" class="input" value=${f.action_type} onChange=${e => setF(Object.assign({}, f, { action_type: e.target.value, action_value: e.target.value === "cat" ? "Tout" : "" }))}><option value="cat">Une catégorie de Joyau</option><option value="product">Un article précis</option><option value="shop">« Ouvrir ma boutique » (vendeurs)</option><option value="none">Pas de bouton</option></select><//>
      ${f.action_type === "cat" && html`<${Field} label="Catégorie"><select id="bn-cat" class="input" value=${f.action_value} onChange=${set("action_value")}>${CATS.map(c => html`<option key=${c} value=${c}>${c === "Tout" ? "Toutes les annonces" : c === "Services" ? "Prestations de services" : c}</option>`)}</select><//>`}
      ${f.action_type === "product" && html`<div class="col" style="gap:8px">${chosen && html`<span class="pill pill-j" style="align-self:flex-start">Article choisi : ${chosen.name}</span>`}
        <div class="search"><${Icon} n="search" s=${18} c="#63666F" /><input id="bn-prod" class="input" value=${pq} onInput=${e => setPq(e.target.value)} placeholder="Chercher l'article…" /></div>
        ${found.map(p => html`<button key=${p.id} class="list-row" style="width:100%;border-left:0;border-right:0;border-top:0;background:none;text-align:left" onClick=${() => { setF(Object.assign({}, f, { action_value: p.id })); setPq(""); }}><b class="small grow">${p.name}</b><span class="tiny muted">${priceLabel(p)}</span></button>`)}</div>`}
      ${f.action_type !== "none" && html`<${Field} label="Texte du bouton"><input id="bn-btn" class="input" value=${f.btn_label} onInput=${set("btn_label")} placeholder="Voir" /><//>`}
      <${Field} label="Afficher jusqu'au" hint="Facultatif : après cette date, la diapositive disparaît automatiquement."><input id="bn-end" class="input" type="date" value=${f.ends_at} onInput=${set("ends_at")} /><//>
      ${err && html`<span class="err-msg">${err}</span>`}
      <${Busy} on=${busy} cls="btn btn-j btn-block" onClick=${save}>${edit ? "Enregistrer" : "Ajouter à la bannière"}<//>
    </div></div>`;
}
/* Mises en avant payantes : « Le top des ventes » et « Recommandé pour vous » (5 articles chacune) */
function AdminFeatured() {
  const fd = useData("featured", fetchFeatured);
  const all = useData("admin-feat-products", () => q(sb.from("products").select("id,name,price,photo_url,kind,price_mode,cat,specs,stock,status,views,clicks,shops(name,city)").eq("status", "online").order("created_at", { ascending: false }).limit(500)));
  const [qq, setQ] = useState({ top: "", reco: "" }); const [end, setEnd] = useState({ top: "", reco: "" });
  const rows = fd.data || [], today = new Date().toISOString().slice(0, 10);
  const stat = id => (all.data || []).find(p => p.id === id) || {};
  const add = async (slot, p) => { try { const n = rows.filter(r => r.slot === slot).length; await q(sb.from("featured").insert({ slot, product_id: p.id, position: n, ends_at: end[slot] || null })); setQ(Object.assign({}, qq, { [slot]: "" })); toast("« " + p.name + " » ajouté."); refresh(); } catch (e) { fail(e); } };
  const del = async r => { try { await q(sb.from("featured").delete().eq("id", r.id)); toast("Article retiré de la bannière."); refresh(); } catch (e) { fail(e); } };
  const setDate = async (r, d) => { try { await q(sb.from("featured").update({ ends_at: d || null }).eq("id", r.id)); refresh(); } catch (e) { fail(e); } };
  const move = async (list, i, dir) => { const j = i + dir; if (j < 0 || j >= list.length) return; try { await q(sb.from("featured").update({ position: j }).eq("id", list[i].id)); await q(sb.from("featured").update({ position: i }).eq("id", list[j].id)); refresh(); } catch (e) { fail(e); } };
  const box = (slot, label, where) => {
    const list = rows.filter(r => r.slot === slot);
    const ql = qq[slot].toLowerCase().trim();
    const found = ql.length >= 2 ? (all.data || []).filter(p => !list.some(r => r.product_id === p.id) && [p.name, p.cat, p.shops && p.shops.name].join(" ").toLowerCase().includes(ql)).slice(0, 8) : [];
    return html`<div class="card col" style="gap:10px">
      <div class="row" style="justify-content:space-between"><b style="font-family:var(--f-head);font-size:17px">${label}</b><span class=${"pill " + (list.length >= 5 ? "pill-warn" : "pill-grey")}>${list.length} / 5</span></div>
      <span class="small muted" style="margin-top:-6px">${where}</span>
      ${list.map((r, i) => { const p = r.products || {}, s = stat(r.product_id), exp = r.ends_at && r.ends_at < today, off = !r.products || p.status !== "online" || p.stock === 0;
        return html`<div key=${r.id} class="list-row" style="align-items:flex-start">
          <span style="width:52px;height:52px;border-radius:12px;background:var(--j-soft);overflow:hidden;flex:none;display:flex">${p.photo_url ? html`<img src=${p.photo_url} alt="" style="width:100%;height:100%;object-fit:cover" />` : p.kind === "service" ? html`<${ServiceVisual} p=${p} />` : ""}</span>
          <span class="grow col" style="gap:4px;min-width:0"><b class="small">${i + 1}. ${p.name || "Article supprimé"}</b><span class="tiny muted">${p.name ? priceLabel(p) + " · " + ((p.shops || {}).name || "") : ""}${s.views !== undefined ? " · " + s.views + " vues · " + s.clicks + " clics WhatsApp" : ""}</span>
            ${(exp || off) && html`<span class="pill pill-warn" style="align-self:flex-start">${exp ? "Période terminée : n'apparaît plus" : "Article indisponible : n'apparaît pas"}</span>`}
            <label class="row tiny muted" style="gap:6px">Jusqu'au <input type="date" class="input" style="height:34px;width:auto;font-size:13px;padding:0 8px" value=${r.ends_at || ""} onChange=${e => setDate(r, e.target.value)} /></label></span>
          <span class="col" style="gap:4px"><button class="icon-btn" style="width:32px;height:32px" aria-label="Monter" disabled=${i === 0} onClick=${() => move(list, i, -1)}><span style="display:inline-flex;transform:rotate(90deg)"><${Icon} n="back" s=${16} /></span></button><button class="icon-btn" style="width:32px;height:32px" aria-label="Descendre" disabled=${i === list.length - 1} onClick=${() => move(list, i, 1)}><span style="display:inline-flex;transform:rotate(-90deg)"><${Icon} n="back" s=${16} /></span></button></span>
          <button class="btn btn-danger btn-sm" onClick=${() => del(r)}>Retirer</button>
        </div>`; })}
      ${!list.length && html`<span class="small muted">Aucun article choisi : la bannière affiche les annonces les plus récentes de Joyau.</span>`}
      ${list.length < 5 && html`<div class="col" style="gap:8px;margin-top:4px">
        <div class="row" style="gap:8px;flex-wrap:wrap"><div class="search grow" style="min-width:200px"><${Icon} n="search" s=${18} c="#63666F" /><input id=${"ft-q-" + slot} class="input" value=${qq[slot]} onInput=${e => setQ(Object.assign({}, qq, { [slot]: e.target.value }))} placeholder="Chercher un article à ajouter…" /></div>
          <label class="row small muted" style="gap:6px">Jusqu'au <input id=${"ft-end-" + slot} type="date" class="input" style="height:44px;width:auto" value=${end[slot]} onChange=${e => setEnd(Object.assign({}, end, { [slot]: e.target.value }))} /></label></div>
        ${found.map(p => html`<button key=${p.id} class="list-row" style="width:100%;border-left:0;border-right:0;border-top:0;background:none;text-align:left" onClick=${() => add(slot, p)}>
          <span style="width:40px;height:40px;border-radius:10px;background:var(--j-soft);overflow:hidden;flex:none;display:flex">${p.photo_url ? html`<img src=${p.photo_url} alt="" style="width:100%;height:100%;object-fit:cover" />` : ""}</span>
          <span class="grow" style="min-width:0"><b class="small">${p.name}</b><br /><span class="tiny muted">${priceLabel(p)} · ${(p.shops || {}).name || ""}</span></span><span class="pill pill-j">+ Ajouter</span></button>`)}
        ${ql.length >= 2 && !found.length && html`<span class="small muted">Aucun article trouvé.</span>`}
      </div>`}
    </div>`;
  };
  return html`<div class="col" style="gap:14px">
    <p class="small muted">Toutes les bannières de la page d'accueil de Joyau, dans l'ordre où elles apparaissent.</p>
    <${AdminBanners} slot="hero" label="Bannière principale" where="Tout en haut de la page d'accueil." />
    <p class="small muted" style="margin-top:6px">Pour « Le top des ventes » et « Recommandé pour vous », choisissez les articles mis en avant (5 au maximum par bannière). Indiquez la date de fin de la période payée : l'article sort automatiquement de la bannière après cette date. Tant qu'aucun article n'est choisi, la bannière montre les annonces les plus récentes.</p>
    ${box("top", "Le top des ventes", "Grande bannière après « Explorer les univers ».")}
    <${AdminBanners} slot="promo" label="Bannière publicitaire" where="Après « Dernières annonces » (« Le goût du pays… »)." />
    ${box("reco", "Recommandé pour vous", "Bannière juste avant « Acheter en 3 gestes ».")}
  </div>`;
}
function AdminJoyau() {
  const p = useData("admin-products", () => q(sb.from("products").select("*, shops(name)").order("created_at", { ascending: false }).limit(300)));
  const toggle = async x => { try { await q(sb.from("products").update({ status: x.status === "hidden_admin" ? "online" : "hidden_admin" }).eq("id", x.id)); refresh(); } catch (e) { fail(e); } };
  return html`<div class="col"><p class="small muted">Masquez une annonce qui ne respecte pas la charte. Le vendeur ne pourra pas la remettre en ligne lui-même.</p>
    ${(p.data || []).map(x => html`<div key=${x.id} class="list-row"><span style="width:46px;height:46px;border-radius:12px;background:var(--j-soft);overflow:hidden;flex:none;display:flex">${x.photo_url ? html`<img src=${x.photo_url} alt="" style="width:100%;height:100%;object-fit:cover" loading="lazy" />` : html`<${ServiceVisual} p=${x} />`}</span><span class="grow" style="min-width:0"><b class="small" style="display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${x.name}</b><span class="tiny muted">${x.shops ? x.shops.name : ""} · ${fmt(x.price)}${x.status !== "online" ? " · masquée" : ""}</span></span>
      <button class=${"btn btn-sm " + (x.status === "hidden_admin" ? "btn-ghost" : "btn-line")} onClick=${() => toggle(x)}>${x.status === "hidden_admin" ? "Rétablir" : "Masquer"}</button></div>`)}
    ${!p.loading && !(p.data || []).length && html`<${Empty} icon="store" title="Aucune annonce pour l'instant" />`}</div>`;
}
function AdminShops() {
  const sh = useData("admin-shops", () => q(sb.from("shops").select("*, profiles(nom,prenoms,mail,tel,account_type,status)").order("created_at", { ascending: false }).limit(500)));
  const rp = useData("admin-reports", () => q(sb.from("reports").select("*, products(name), shops(name)").eq("status", "open").order("created_at", { ascending: false }).limit(200)));
  const [busy, setBusy] = useState("");
  const setStatus = async (x, st) => { setBusy(x.id + st); try { await q(sb.from("shops").update({ status: st }).eq("id", x.id)); toast(st === "active" ? "Boutique « " + x.name + " » validée. Le vendeur est prévenu." : "Boutique suspendue. Le vendeur est prévenu."); refresh(); } catch (e) { fail(e); } setBusy(""); };
  const done = async r => { try { await q(sb.from("reports").update({ status: "done" }).eq("id", r.id)); toast("Signalement traité."); refresh(); } catch (e) { fail(e); } };
  const all = sh.data || [], pend = all.filter(x => x.status === "pending"), others = all.filter(x => x.status !== "pending"), reps = rp.data || [];
  const who = x => { const p = x.profiles || {}; return html`<span class="tiny muted" style="line-height:1.5">${p.nom ? fullName(p) + " · " : ""}${p.account_type === "seller" ? "Vendeur Joyau" : "Membre Force Chrétienne"}${x.verified ? " (vérifié)" : ""}<br />WhatsApp ${x.whatsapp}${p.mail ? " · " + p.mail : ""}</span>`; };
  const head = x => html`<span class="row"><span class="logo-sq" style="width:44px;height:44px;background:#1D4ED8">${initials(x.name)}</span><span class="grow" style="min-width:0"><b>${x.name}</b> <span class="pill pill-j">${x.kind === "services" ? "Prestataire" + (x.metier ? " · " + x.metier : "") : x.kind === "immobilier" ? "Immobilier" : "Boutique"}</span><br /><span class="small muted">${x.kind === "services" ? (x.zone || x.city || "") : (x.city || "")} · ${ago(x.created_at)}</span></span></span>`;
  return html`<div class="col" style="gap:10px">
    <div class="section-title" style="margin:4px 0 0"><h2 style="font-size:17px">À valider (${pend.length})</h2></div>
    <p class="small muted" style="margin-top:-4px">Une boutique validée publie ensuite ses produits instantanément.</p>
    ${pend.map(x => html`<div key=${x.id} class="card col" style="gap:8px">${head(x)}${who(x)}${x.description && html`<span class="small" style="line-height:1.5">${x.description}</span>`}
      <span class="row" style="gap:8px"><${Busy} on=${busy === x.id + "active"} cls="btn btn-gold btn-sm grow" onClick=${() => setStatus(x, "active")}><${Icon} n="check" s=${17} w=${2.6} />Valider<//><${Busy} on=${busy === x.id + "suspended"} cls="btn btn-danger btn-sm grow" onClick=${() => setStatus(x, "suspended")}>Refuser<//></span></div>`)}
    ${!sh.loading && !pend.length && html`<span class="small muted">Aucune boutique en attente.</span>`}
    <div class="section-title" style="margin:14px 0 0"><h2 style="font-size:17px">Signalements (${reps.length})</h2></div>
    ${reps.map(r => html`<div key=${r.id} class="card col" style="gap:8px;border-color:#F3C4C4">
      <span class="small"><b>${r.products ? "Annonce « " + r.products.name + " »" : r.shops ? "Boutique « " + r.shops.name + " »" : "Joyau"}</b> · <span class="muted">${ago(r.created_at)}</span></span>
      <span class="small" style="line-height:1.5">${r.reason}</span>
      <span class="row" style="gap:8px">${(r.product_id || r.shop_id) && html`<button class="btn btn-line btn-sm grow" onClick=${() => r.product_id ? push("product", { id: r.product_id }) : push("seller", { id: r.shop_id })}>Voir</button>`}<button class="btn btn-ghost btn-sm grow" onClick=${() => done(r)}>Marquer traité</button></span></div>`)}
    ${!rp.loading && !reps.length && html`<span class="small muted">Aucun signalement ouvert.</span>`}
    <div class="section-title" style="margin:14px 0 0"><h2 style="font-size:17px">Toutes les boutiques (${others.length})</h2></div>
    ${others.map(x => html`<div key=${x.id} class="list-row"><span class="grow col" style="min-width:0;gap:2px"><b class="small">${x.name} <span class="pill pill-j">${x.kind === "services" ? "Prestataire" : x.kind === "immobilier" ? "Immobilier" : "Boutique"}</span> <span class=${"pill " + (x.status === "active" ? "pill-ok" : "pill-grey")}>${x.status === "active" ? "En ligne" : "Suspendue"}</span></b>${who(x)}</span>
      ${x.status === "active" ? html`<button class="btn btn-line btn-sm" onClick=${() => openSheet("confirm", { title: "Suspendre « " + x.name + " » ?", text: "La boutique et tous ses produits disparaissent de Joyau jusqu'à sa réactivation. Le vendeur est prévenu.", ok: "Suspendre", fn: () => setStatus(x, "suspended") })}>Suspendre</button>` : html`<button class="btn btn-ghost btn-sm" onClick=${() => setStatus(x, "active")}>Réactiver</button>`}</div>`)}
  </div>`;
}
function AdminAll() {
  const [qq, setQ] = useState("");
  const m = useData("admin-all", () => q(sb.from("profiles").select("*").neq("status", "pending").order("created_at", { ascending: false }).limit(1000)));
  const [kind, setKind] = useState("all");
  const list = (m.data || []).filter(x => (kind === "all" || (x.account_type || "member") === kind) && (!qq || [fullName(x), x.mail, x.eglise, x.tel, x.whatsapp].join(" ").toLowerCase().includes(qq.toLowerCase())));
  const setStatus = async (x, st) => { try { await q(sb.from("profiles").update({ status: st }).eq("id", x.id)); refresh(); toast(st === "active" ? "Membre réactivé." : "Membre suspendu."); } catch (e) { fail(e); } };
  return html`<div class="col">
    <div class="search"><${Icon} n="search" s=${19} c="#63666F" /><input id="adm-q" class="input" value=${qq} onInput=${e => setQ(e.target.value)} placeholder="Nom, e-mail, église…" /></div>
    <div class="chips" style="margin:2px 0 6px">${[["all", "Tous"], ["member", "Membres Force Chrétienne"], ["seller", "Vendeurs Joyau"]].map(([k, l]) => html`<button key=${k} class=${"chip" + (kind === k ? " on" : "")} onClick=${() => setKind(k)}>${l}</button>`)}</div>
    ${list.map(x => html`<div key=${x.id} class="list-row"><${Avatar} p=${x} size=${42} /><span class="grow" style="min-width:0"><b class="small">${fullName(x)}</b>${x.role === "admin" && html` <span class="pill pill-gold">Admin</span>`}<br /><span class="tiny muted">${x.mail || (x.whatsapp ? "WhatsApp " + x.whatsapp : "")} · ${x.account_type === "seller" ? "vendeur Joyau" : "membre"}${x.status === "active" ? "" : " · refusé / suspendu"}</span></span>
      ${x.account_type === "seller" && !x.mail && html`<button class="btn btn-ghost btn-sm" onClick=${() => openSheet("tmpPw", { p: x })}>Nouveau mot de passe</button>`}
      ${x.role !== "admin" && (x.status === "active" ? html`<button class="btn btn-line btn-sm" onClick=${() => openSheet("confirm", { title: "Suspendre " + fullName(x) + " ?", text: x.account_type === "seller" ? "Il ne pourra plus ouvrir de boutique ni ajouter de produits tant que vous ne l'aurez pas réactivé." : "Il n'aura plus accès au réseau tant que vous ne l'aurez pas réactivé.", ok: "Suspendre", fn: () => setStatus(x, "refused") })}>Suspendre</button>` : html`<button class="btn btn-ghost btn-sm" onClick=${() => setStatus(x, "active")}>Réactiver</button>`)}</div>`)}
  </div>`;
}

/* Vendeur inscrit sans e-mail : mot de passe provisoire remis par l'administrateur */
function TmpPwSheet({ p }) {
  const [pw, setPw] = useState(""); const [busy, setBusy] = useState(false); const [err, setErr] = useState("");
  const gen = async () => { setBusy(true); setErr(""); try { const d = await joyauAuth({ action: "reset", user_id: p.id }); setPw(d.password); } catch (e) { setErr(e.message || String(e)); } setBusy(false); };
  const msg = "Bonjour " + (p.prenoms || "") + ", voici votre mot de passe provisoire Joyau : " + pw + "\nConnectez-vous avec votre numéro WhatsApp et ce mot de passe.";
  return html`<${Sheet}><div class="col" style="gap:12px;padding-bottom:4px">
    <h2 style="font-size:20px">Nouveau mot de passe</h2>
    <p class="muted" style="line-height:1.55">${fullName(p)} s'est inscrit(e) sans e-mail${p.whatsapp ? " (WhatsApp " + p.whatsapp + ")" : ""}. Générez un mot de passe provisoire et envoyez-le sur son WhatsApp. L'ancien mot de passe ne fonctionnera plus.</p>
    ${err && html`<span class="err-msg">${err}</span>`}
    ${pw ? html`<div class="card center" style="font-family:var(--f-head);font-size:24px;letter-spacing:.5px;user-select:all">${pw}</div>
        <a class="btn btn-block" style="background:#25D366;color:#fff" href=${"https://wa.me/" + waNumber(p.whatsapp || p.tel) + "?text=" + encodeURIComponent(msg)} target="_blank" rel="noopener"><${Icon} n="wa" s=${20} />Envoyer sur WhatsApp</a>`
      : html`<${Busy} on=${busy} cls="btn btn-ink btn-block" onClick=${gen}>Générer un mot de passe provisoire<//>`}
    <button class="btn btn-ghost btn-block" onClick=${closeSheet}>Fermer</button></div><//>`;
}
function ConfirmSheet({ title, text, ok, fn }) {
  const [busy, setBusy] = useState(false);
  return html`<${Sheet}><div class="col" style="gap:12px;padding-bottom:4px"><h2 style="font-size:20px">${title}</h2><p class="muted" style="line-height:1.55">${text}</p>
    <${Busy} on=${busy} cls="btn btn-block" style="background:#B91C1C;color:#fff" onClick=${async () => { setBusy(true); try { await fn(); UI.sheet = null; refresh(); } catch (e) { fail(e); } setBusy(false); }}>${ok}<//><button class="btn btn-ghost btn-block" onClick=${closeSheet}>Annuler</button></div><//>`;
}

/* ---------- Navigation ---------- */
function Nav() {
  const tabs = [["home", "Accueil", "home"], ["network", "Réseau", "users"], ["compose", "Publier", ""], ["messages", "Messages", "chat"], ["opps", "Opportunités", "brief"]];
  const u = useUnread();
  return html`<nav class="nav" aria-label="Navigation principale">
    ${tabs.map(([k, label, ic]) => k === "compose"
      ? html`<button key=${k} class="joyau-tab pub-tab" aria-label="Nouvelle publication" onClick=${() => { if (!isMember()) { openSheet("join", { what: "La publication" }); return; } push("compose"); }}><span class="jt-icon"><${Icon} n="plus" s=${28} c="#23262D" w=${2.4} /></span>${label}</button>`
      : html`<button key=${k} class=${UI.tab === k ? "on" : ""} aria-current=${UI.tab === k ? "page" : null} onClick=${() => { if (!isMember()) { openSheet("join", { what: label === "Messages" ? "La messagerie" : label === "Réseau" ? "Le réseau" : label === "Accueil" ? "Le fil d'actualité" : "L'espace Opportunités" }); return; } go(k); }}><${Icon} n=${ic} s=${23} w=${UI.tab === k ? 2.3 : 1.9} />${label}${k === "messages" && u.msgs ? html`<span class="dot">${u.msgs}</span>` : ""}</button>`)}
  </nav>`;
}

function OverlayView({ o }) {
  switch (o.type) {
    case "profile": return html`<${Profile} id=${o.id} />`;
    case "compose": return html`<${Compose} kind=${o.kind} edit=${o.edit} />`;
    case "chat": return html`<${Chat} id=${o.id} />`;
    case "notifs": return html`<${Notifs} />`;
    case "jobForm": return html`<${JobForm} edit=${o.edit} />`;
    case "servForm": return html`<${ServForm} edit=${o.edit} />`;
    case "event": return isMember() || isAdmin() ? html`<${EventView} id=${o.id} />` : null;
    case "eventForm": return isMember() ? html`<${EventForm} edit=${o.edit} />` : null;
    case "dealForm": return html`<${DealForm} edit=${o.edit} cat=${o.cat} />`;
    case "seekerForm": return isMember() ? html`<${SeekerForm} edit=${o.edit} />` : null;
    case "applyForm": return isMember() ? html`<${ApplyForm} j=${o.j} />` : null;
    case "product": return html`<${Product} id=${o.id} />`;
    case "seller": return html`<${Seller} id=${o.id} />`;
    case "favs": return html`<${Favs} />`;
    case "shop": return html`<${Shop} kind=${o.kind} />`;
    case "shopEdit": return html`<${ShopForm} edit kind=${o.kind} />`;
    case "shopNew": return html`<${ShopForm} kind=${o.kind} />`;
    case "productForm": return html`<${ProductForm} shop=${o.shop} edit=${o.edit} />`;
    case "bannerForm": return isAdmin() ? html`<${BannerForm} slot=${o.slot} edit=${o.edit} />` : null;
    case "sellerAuth": return html`<${SellerAuth} mode=${o.mode} />`;
    case "editProfile": return html`<${EditProfile} />`;
    case "password": return html`<${ChangePassword} />`;
    case "install": return html`<${Install} />`;
    case "pushSettings": return html`<${PushSettings} />`;
    case "admin": return isAdmin() ? html`<${Admin} />` : null;
  }
  return null;
}
function SheetView({ s }) {
  switch (s.type) {
    case "join": return html`<${JoinPrompt} what=${s.what} />`;
    case "job": return html`<${JobSheet} j=${s.j} />`;
    case "wa": return html`<${WaSheet} msg=${s.msg} num=${s.num} seller=${s.seller} title=${s.title} />`;
    case "newMsg": return html`<${NewMsgSheet} />`;
    case "confirm": return html`<${ConfirmSheet} ...${s} />`;
    case "servView": return html`<${ServSheet} x=${s.x} />`;
    case "seekView": return html`<${SeekerSheet} x=${s.x} />`;
    case "dealView": return html`<${DealSheet} x=${s.x} />`;
    case "tmpPw": return isAdmin() ? html`<${TmpPwSheet} p=${s.p} />` : null;
    case "installJoyau": return html`<${InstallJoyauSheet} />`;
    case "report": return html`<${ReportSheet} product_id=${s.product_id} shop_id=${s.shop_id} name=${s.name} />`;
    case "copy": return html`<${Sheet}><div class="col" style="gap:12px"><h2 style="font-size:19px">Copiez ce lien</h2><input id="copy-url" class="input" readonly value=${s.url} onFocus=${e => e.target.select()} /><button class="btn btn-ink btn-block" onClick=${closeSheet}>Fermer</button></div><//>`;
  }
  return null;
}

function App() {
  const [, setTick] = useState(0);
  useEffect(() => { rerender = () => setTick(t => t + 1); boot(); }, []);
  useEffect(() => { if (!DESK_MQ) return; const f = () => rerender(); try { DESK_MQ.addEventListener("change", f); } catch (e) { DESK_MQ.addListener(f); } }, []);
  const desk = isDesk();
  useEffect(() => {
    const onKey = e => { if (e.key === "Escape") { if (UI.sheet) closeSheet(); else if (UI.stack.length) back(); } };
    addEventListener("keydown", onKey); return () => removeEventListener("keydown", onKey);
  }, []);
  const top = UI.stack[UI.stack.length - 1];
  let screen;
  if (!S.booted) screen = html`<div class="welcome" style="align-items:center;justify-content:center;gap:18px"><${Shield} s=${84} /><span class="spin"></span></div>`;
  else if (JOYAU_MODE) screen = S.recovery && S.session ? html`<div class="j-scope"><${NewPassword} /></div>` : html`<main><${JoyauTab} /></main>`;
  else if (S.recovery && S.session) screen = html`<${NewPassword} />`;
  else if (UI.start === "login" && !S.session) screen = html`<${Login} />`;
  else if (UI.start === "signup" && !S.session) screen = html`<${Signup} />`;
  else if (UI.start === "upgrade" && isSeller()) screen = html`<${ProfileSetup} upgrade />`;
  else if (isMember() || S.guest || isSeller()) {
    if (!isMember() && UI.tab !== "joyau") UI.tab = "joyau";
    const tab = UI.tab;
    if (desk) screen = html`<div class="dk">
      <${DeskBar} />
      <main>${tab === "joyau" ? html`<${JoyauTab} />` : html`<${DeskPage} tab=${tab} />`}</main>
    </div>`;
    else screen = html`<div>
      ${tab !== "joyau" && html`<${TopBar} />`}
      <main>${tab === "home" ? html`<${HomeTab} />` : tab === "network" ? html`<${NetworkTab} />` : tab === "messages" ? html`<${MessagesTab} />` : tab === "opps" ? html`<${OppsTab} />` : html`<${JoyauTab} />`}</main>
      ${tab !== "joyau" && isMember() && html`<button class="fab fab-joyau" aria-label="Ouvrir Joyau" onClick=${() => go("joyau")}><${Bag} s=${34} /></button>`}
      <${Nav} />
    </div>`;
  }
  else if (S.session && !S.me) screen = html`<${ProfileSetup} />`;
  else if (S.me && S.me.status === "refused") screen = html`<${ProfileSetup} redo />`;
  else if (S.me && S.me.status === "pending") screen = html`<${Pending} />`;
  else screen = html`<${Welcome} />`;
  return html`<div class=${desk ? "shell desk" : "shell"}>
    ${screen}
    ${desk && S.booted && top && html`<div class="ov-bg" onClick=${back}></div>`}
    ${S.booted && top && html`<${OverlayView} key=${UI.stack.length + top.type} o=${top} />`}
    ${UI.sheet && html`<${SheetView} s=${UI.sheet} />`}
    ${UI.toast && html`<div class="toast" role="status">${UI.toast}</div>`}
  </div>`;
}

render(html`<${App} />`, document.getElementById("app"));
if ("serviceWorker" in navigator && location.protocol === "https:") addEventListener("load", () => navigator.serviceWorker.register("/sw.js").catch(() => {}));
