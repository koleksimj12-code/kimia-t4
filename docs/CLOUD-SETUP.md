# Switching on free login + sync (optional)

Without this, the app works perfectly but progress stays on each device. Doing the steps below once gives students a login, and progress follows them to any phone or computer.
Everything here is on Google Firebase's free "Spark" plan: **no credit card, no payment**. (Free limits: 50,000 reads and 20,000 writes per day, 1 GB storage. This app writes one small record per student, so a whole school fits easily.)

Time needed: about 15 minutes.

## A. Create the Firebase project
1. Go to https://console.firebase.google.com and sign in with any Google account.
2. **Create a project** (or "Add project"). Name it e.g. `kimia-t4`. When asked about Google Analytics, switch it **off**. Click **Create project**.

## B. Turn on sign-in
1. Left menu: **Build → Authentication → Get started**.
2. Tab **Sign-in method**:
   - Click **Email/Password**, switch on the first toggle (leave "Email link" off), **Save**.
   - Click **Google**, switch on, choose a "Project support email" (your email), **Save**. (Optional: skip Google if you only want email logins.)
3. Tab **Settings → Authorized domains → Add domain**: type your site host, e.g. `koleksimj12-code.github.io` (no https://, no path). `localhost` is already there.

## C. Create the database and the safety rules
1. Left menu: **Build → Firestore Database → Create database**.
2. Location: choose `asia-southeast1 (Singapore)` (closest to Malaysia). Choose **Start in production mode**. Create.
3. Open the **Rules** tab, delete everything and paste exactly this, then **Publish**:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Each student can read/write/delete ONLY their own record.
    match /users/{uid} {
      allow read, delete: if request.auth != null && request.auth.uid == uid;
      allow create, update: if request.auth != null && request.auth.uid == uid
        && request.resource.data.data is string
        && request.resource.data.data.size() < 200000;
    }
  }
}
```
Everything else is denied. Nobody (including other students) can read someone else's progress.

## D. Connect the app
1. Click the gear next to **Project Overview → Project settings**. Scroll to **Your apps** → click the web icon `</>` → nickname `kimia-t4` → **Register app** (do NOT tick "Firebase Hosting").
2. You will see a `firebaseConfig = { apiKey: ..., authDomain: ..., projectId: ..., appId: ... }` block. Copy those four values.
3. Open `js/config.js` in your GitHub repo (click the file → pencil icon) and paste them between the quotes:
```
firebase: { apiKey: 'AIza...', authDomain: 'kimia-t4.firebaseapp.com', projectId: 'kimia-t4', appId: '1:123...:web:abc...' },
```
4. **Commit changes**. Wait a minute, reload the site (twice), open **Me → Account & sync**.

> The apiKey is *not a secret*. It only identifies your project; the Rules in step C are what protect the data. Do not worry about it being public on GitHub.

## E. Test
Create an account on your phone, answer a few questions, tap **Sync now**. Open the site on a computer, sign in: your progress should appear. Progress from both devices is merged and the best result of each topic is kept.

## Troubleshooting
| Message | Fix |
|---|---|
| "This website address is not authorised" | Step B3: add your exact domain. |
| "Cloud rules refused the save" | Step C3: rules not published or pasted wrongly. |
| "This sign-in method is not enabled" | Step B2. |
| Nothing happens / offline message | Check internet; hard-refresh. |

## Student privacy
Data stored: email, a progress file (scores, XP, streak). Students can delete their cloud data or account inside the app (Me → Account & sync). You can also delete users in Firebase console → Authentication. If students are under 18, tell parents/teacher and keep sign-in optional (it is).

# Switching on free visit counts (optional)
1. Go to https://www.goatcounter.com → **Sign up** (free for non-commercial use). Choose a site code, e.g. `kimiat4`.
2. In `js/config.js` set `goatcounter: 'kimiat4'`, commit.
3. Open `https://kimiat4.goatcounter.com` to see anonymous page counts (which topics are used). No cookies, no personal data, respects Do Not Track, and students can switch it off in Account & sync.
