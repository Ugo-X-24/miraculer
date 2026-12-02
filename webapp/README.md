# Symbols — web app

A private app for you and up to 18 friends. One account per animal symbol (19 total).
No dependencies: just Node.js 18+.

## Accounts
- **Admin:** username `turtle`, password `1609` (first start only — change it right away in Settings, the gear icon).
- **Friends:** the admin opens **People → Invite** next to a free symbol, taps **Copy**, and sends the text to the friend.
  The friend opens the site, picks **First time? Join**, types their username (the animal, e.g. `ladybug`),
  the invite code, and chooses their own password. After that they log in with username + password.
- Codes work once, for one symbol, and expire after 3 days. The admin can cancel a code or remove a person at any time.
- 5 wrong logins from one place locks that username for a minute.

## Calls
Tap a symbol (or **Call** in People). The other person's screen rings and shows your symbol.
Voice uses WebRTC and **needs HTTPS** (every host below gives you that). Both people must have the app open.
Very strict networks (some mobile carriers/offices) may block voice because no relay (TURN) server is included.

## Run locally
    node server.js        # then open http://localhost:3000

## Put it online (Render, simplest)
1. Put these files on GitHub (a private repo is fine) with `server.js` and `render.yaml` at the top level of the repo.
2. On render.com: **New → Blueprint**, connect your GitHub account, pick the repo, and click **Apply**.
3. When asked for `ADMIN_PASSWORD`, enter the admin (turtle) password you want. It is only used the first time the server starts.
4. Render asks for payment details because the plan is paid (the disk that keeps accounts needs it). Wait for the deploy to finish.
5. Open the address Render shows (like `https://symbols-app.onrender.com`), log in as `turtle`, then use **People → Invite** to bring your friends in.

Updates: push changes to GitHub and Render redeploys on its own. Accounts live on the disk at `/data`, so they survive redeploys.

No Blueprint? Create a *Web Service* by hand: runtime Node, start command `node server.js`, a paid instance, a disk mounted at `/data`, and env vars `DATA_DIR=/data` and `ADMIN_PASSWORD`.

Share the site address with your friends; on phones they can use "Add to Home Screen".

## Files
- `render.yaml` — one-click Render setup
- `server.js` — accounts, invite codes, who's online, call signalling (stores data in `DATA_DIR/data.json`)
- `public/` — the app (index.html, styles.css, app.js, symbols/*.webp)
