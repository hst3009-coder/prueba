// ─────────────────────────────────────────────────────────────
// PLANTILLA — renombra este archivo a `firebase.js` cuando estés
// listo para conectar datos reales, y crea un archivo `.env.local`
// (NO lo subas a git) con tus credenciales:
//
// VITE_FIREBASE_API_KEY=...
// VITE_FIREBASE_AUTH_DOMAIN=...
// VITE_FIREBASE_DATABASE_URL=...
// VITE_FIREBASE_PROJECT_ID=...
// VITE_FIREBASE_STORAGE_BUCKET=...
// VITE_FIREBASE_MESSAGING_SENDER_ID=...
// VITE_FIREBASE_APP_ID=...
//
// ⚠️ Antes de usar esto: regenera la API Key en Firebase Console.
// La que aparecía en tus notas quedó expuesta y debe rotarse.
// ─────────────────────────────────────────────────────────────

import { initializeApp } from 'firebase/app';
import { getDatabase, ref, onValue } from 'firebase/database';
import { getAuth, signInWithEmailAndPassword, signOut } from 'firebase/auth';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);

// Cada "database" del proyecto original en realidad vive dentro de UNA
// sola Realtime Database, bajo una clave raíz distinta. Si en tu caso
// son 3 instancias de RTDB separadas (con URLs distintas), inicializa
// cada una con getDatabase(app, databaseURL) en vez de compartir `db`.
const db = getDatabase(app);

export const dbRefs = {
  tienda: ref(db, 'ai-studio-6b70c362-a479-4ea0-8bb5-1686dcd422ee'),
  finanzasRH: ref(db, 'ai-studio-74761c75-22b4-4132-8f2e-603bd6848191'),
  finanzasPersonal: ref(db, 'ai-studio-bf7f468a-a141-43f6-bdcd-8c950ea8248a'),
};

export function subscribeToTienda(callback) {
  return onValue(dbRefs.tienda, (snapshot) => callback(snapshot.val()));
}

export function subscribeToFinanzasRH(callback) {
  return onValue(dbRefs.finanzasRH, (snapshot) => callback(snapshot.val()));
}

export function subscribeToFinanzasPersonal(callback) {
  return onValue(dbRefs.finanzasPersonal, (snapshot) => callback(snapshot.val()));
}

export function login(email, password) {
  return signInWithEmailAndPassword(auth, email, password);
}

export function logout() {
  return signOut(auth);
}
