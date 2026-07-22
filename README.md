# Campus Cart — VIT Student Marketplace

A checked-notebook themed peer-to-peer campus marketplace designed for VIT students to buy and sell books, cycles, electronics, and lab gear with real-time Firestore synchronization and Google Authentication restricted to `@vitstudent.ac.in`.

---

## 🚀 How to Deploy to Vercel

Follow these exact steps to deploy this app to **Vercel**:

### Step 1: Create a Firebase Project
1. Go to [console.firebase.google.com](https://console.firebase.google.com) and click **Add project**.
2. Name your project (e.g., `campus-cart-vit`) and click **Continue**.
3. In the sidebar, go to **Build** → **Firestore Database** → click **Create database**.
4. Choose starting mode: **Test mode** (for development) and select your preferred location.
5. In the sidebar, go to **Build** → **Authentication** → **Get Started** → enable **Google** sign-in provider.
6. Click the gear icon (top left) → **Project settings** → **Your apps** → click **Web (`</>`)** to register your web app.
7. Copy the `firebaseConfig` keys (`apiKey`, `authDomain`, `projectId`, etc.).

---

### Step 2: Push Repository to GitHub
1. Initialize git and commit all source files:
   ```bash
   git init
   git add .
   git commit -m "Initial Campus Cart commit"
   ```
2. Push your repository to your GitHub account.

---

### Step 3: Deploy on Vercel
1. Log in to [Vercel](https://vercel.com) and click **Add New** → **Project**.
2. Select your GitHub repository.
3. In **Environment Variables**, add the following keys with the values from your `firebaseConfig`:
   - `VITE_FIREBASE_API_KEY`
   - `VITE_FIREBASE_AUTH_DOMAIN`
   - `VITE_FIREBASE_PROJECT_ID`
   - `VITE_FIREBASE_STORAGE_BUCKET`
   - `VITE_FIREBASE_MESSAGING_SENDER_ID`
   - `VITE_FIREBASE_APP_ID`
4. Click **Deploy**. Vercel will build and host your production app in under a minute!

---

### Step 4: Add Authorized Domain in Firebase Auth
1. In Firebase Console → **Authentication** → **Settings** → **Authorized domains**.
2. Add your Vercel deployment URL (e.g. `your-app-name.vercel.app`).

---

## 📱 Features Included
- **Google OAuth Login**: Restricted strictly to `@vitstudent.ac.in` emails.
- **Real-Time Firestore Sync**: Listings update instantly across all open browser tabs using `onSnapshot`.
- **Client-side Image Compression**: Uploaded photos are compressed into base64 before storing.
- **Native Share Sheet**: Paper-plane share button on every card with clipboard fallback.
- **My Listings**: Tab showing owned listings with instant Firestore deletion.
- **Checked Notebook Theme**: Aesthetic typography, doodle accents, paper-tag chips, and corkboard layouts.
