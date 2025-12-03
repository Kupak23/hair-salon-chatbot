# Hair Salon Chatbot (Messenger)


Ez a repo egy egyszerű, Replit és GitHub kompatibilis Messenger chatbotot tartalmaz fodrászatok számára. Kétnyelvű (magyar/angol), és alapvető funkciókat nyújt: üdvözlés, árlista, szolgáltatások, időpontfoglalás, lemondás, nyitvatartás és cím.


## Fájlok
- `index.js` – a chatbot szervere (Express)
- `package.json` – függőségek
- `.replit`, `replit.nix` – Replit konfiguráció
- `config.example.json` – példa konfiguráció


## Gyors indítás (GitHub -> Replit)
1. Hozz létre egy új GitHub repo-t és push-old a fájlokat (lásd lent).
2. Importáld Replitre: New Repl → Import from GitHub → válaszd ki a repo-t.
3. A Replit "Secrets" paneljében add meg a környezeti változókat:
- `PAGE_ACCESS_TOKEN` = <Facebook Page Access Token>
- `VERIFY_TOKEN` = <tetszőleges verify token, pl. fodrasz123>
4. Állítsd be a Facebook App webhookját:
- Webhook URL: `https://<your-repl>.repl.co/webhook`
- Verify token: ugyanaz, amit a Replitben megadtál
- Subscribe events: `messages`, `messaging_postbacks`


## Git parancsok (ha lokálisan dolgozol)
```bash
git init
git add .
git commit -m "Initial commit - hair salon chatbot"
git branch -M main
git remote add origin https://github.com/<your-username>/hair-salon-chatbot.git
git push -u origin main