// Only what the site needs: sign-in and database of Firebase. "npm run firebase" builds firebase.js from it.
import { initializeApp } from "firebase/app";
import { initializeAuth, indexedDBLocalPersistence, browserLocalPersistence, connectAuthEmulator, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, deleteUser, EmailAuthProvider, reauthenticateWithCredential } from "firebase/auth";
import { getFirestore, connectFirestoreEmulator, collection, getDocs, doc, getDoc, setDoc, deleteDoc, deleteField } from "firebase/firestore/lite";
export function start(config, emulator) {
  const app = initializeApp(config), auth = initializeAuth(app, { persistence: [indexedDBLocalPersistence, browserLocalPersistence] }), db = getFirestore(app);
  if (emulator) { connectAuthEmulator(auth, "http://127.0.0.1:9099", { disableWarnings: true }); connectFirestoreEmulator(db, "127.0.0.1", 8085); }
  const at = path => doc(db, path);
  return {
    ready: async () => { await auth.authStateReady(); return auth.currentUser; },
    user: () => auth.currentUser,
    signUp: (email, password) => createUserWithEmailAndPassword(auth, email, password),
    logIn: (email, password) => signInWithEmailAndPassword(auth, email, password),
    verify: password => reauthenticateWithCredential(auth.currentUser, EmailAuthProvider.credential(auth.currentUser.email, password)),
    logOut: () => signOut(auth), deleteAccount: () => deleteUser(auth.currentUser),
    read: async path => { const s = await getDoc(at(path)); return s.exists() ? s.data() : null; },
    all: async path => Object.fromEntries((await getDocs(collection(db, path))).docs.map(s => [s.id, s.data()])),
    write: (path, data) => setDoc(at(path), data, { merge: true }), remove: path => deleteDoc(at(path)), REMOVED: deleteField(),
  };
}
