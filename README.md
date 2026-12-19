# Master Study

React + Vite + React Router + Firebase (Realtime Database, Hosting).

## How it works

- `/` shows three subjects: Chemistry, Physics, Maths.
- Chemistry shows 16 study images in order. Maths and Physics say "This subject is currently not available."
- The footer "Powered by Master Study" opens a popup when clicked.
  Pressing and holding the word **Master** for 3 seconds opens register / log in.
- After login everyone lands in one group chat (`/chat`). It loads the last 30 messages, and scrolling up loads 30 more each time.
- The login lasts only for the browser session, so reopening the site always starts at the subjects.

## 1. Firebase setup (once)

Only the Realtime Database is used. There is no Firebase Authentication, email or Firestore.

In the Firebase console for project `chat-website-9417a`:

1. **Realtime Database → Data**: if the URL at the top is not
   `https://chat-website-9417a-default-rtdb.firebaseio.com`, paste it into `databaseURL` in `src/firebase.js`.
2. **Realtime Database → Rules** → paste `database.rules.json` → **Publish**.

## 2. Run locally

```bash
npm install
npm run dev
```

## 3. Deploy

```bash
npm install -g firebase-tools
firebase login
npm run build
firebase deploy
```

## Registration code and images

- The registration code is `REGISTRATION_CODE` in `src/data.js`. Logging in does not need it.
- Chemistry images are in `public/images/chemistry` (01.png to 16.png). Subject covers are in `public/images/covers`.
- To make Maths or Physics available, set its `pages` list in `src/data.js` (see Chemistry).
