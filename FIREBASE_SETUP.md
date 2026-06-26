# IR Production Firebase Setup

## Folder to Upload or Deploy

Use this folder for Firebase Hosting:

`C:\Users\vashi\Documents\Codex\2026-06-26\cr\outputs\ir-production-website`

This folder contains the complete website:

- `index.html`
- `styles.css`
- `app.js`
- `firebase-config.js`
- `firebase.json`
- `firestore.rules`
- `assets/studio-hero.png`

## Firebase Backend Used

The website is integrated with Firebase Firestore.

Firestore collections/documents:

- `siteContent/main`
  - Stores editable website content from the admin panel.
  - Includes offers, pricing, services, portfolio, about text, testimonials, and contact details.

- `inquiries`
  - Stores booking/contact form submissions from website visitors.

## Setup Steps

1. Create a Firebase project.
2. Enable Firestore Database.
3. Enable Firebase Authentication.
4. In Authentication, enable Email/Password sign-in.
5. Create an admin user email and password.
6. Open `firebase-config.js`.
7. Replace the placeholder values with your Firebase web app config.
8. Deploy the folder with Firebase Hosting.

## Firebase Config File

Edit:

`firebase-config.js`

Replace:

```js
export const firebaseConfig = {
  apiKey: "PASTE_API_KEY",
  authDomain: "PASTE_PROJECT_ID.firebaseapp.com",
  projectId: "PASTE_PROJECT_ID",
  storageBucket: "PASTE_PROJECT_ID.appspot.com",
  messagingSenderId: "PASTE_MESSAGING_SENDER_ID",
  appId: "PASTE_APP_ID"
};
```

with the config from Firebase Project Settings > Your apps > Web app.

## Admin Login

The admin panel now uses:

- Website access code: `admin123`
- Firebase admin email: the email you create in Firebase Authentication
- Firebase admin password: the password for that Firebase user

After login, admin edits are saved into Firestore.

## Deploy Commands

From inside this folder:

```bash
firebase login
firebase init hosting firestore
firebase deploy
```

When Firebase asks for the public directory, use:

```text
.
```

If Firebase asks whether to overwrite `firebase.json` or `firestore.rules`, choose no because these files already exist.

## Security Note

The included Firestore rules allow everyone to read public site content and submit inquiries. Only authenticated Firebase users can edit website content or read inquiries.
