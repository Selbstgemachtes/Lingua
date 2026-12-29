// Nur was die Seite braucht: Anmeldung und Datenbank von Firebase. Wird mit "npm run firebase" zu firebase.js gebaut.
import { initializeApp } from "firebase/app";
import { initializeAuth, indexedDBLocalPersistence, browserLocalPersistence, connectAuthEmulator, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, deleteUser, EmailAuthProvider, reauthenticateWithCredential } from "firebase/auth";
import { getFirestore, connectFirestoreEmulator, collection, getDocs, doc, getDoc, setDoc, deleteDoc, deleteField } from "firebase/firestore/lite";
export function start(konfig, probe) {
  const app = initializeApp(konfig), auth = initializeAuth(app, { persistence: [indexedDBLocalPersistence, browserLocalPersistence] }), db = getFirestore(app);
  if (probe) { connectAuthEmulator(auth, "http://127.0.0.1:9099", { disableWarnings: true }); connectFirestoreEmulator(db, "127.0.0.1", 8085); }
  const d = pfad => doc(db, pfad);
  return {
    bereit: async () => { await auth.authStateReady(); return auth.currentUser; },
    ich: () => auth.currentUser,
    neu: (mail, pw) => createUserWithEmailAndPassword(auth, mail, pw),
    anmelden: (mail, pw) => signInWithEmailAndPassword(auth, mail, pw),
    pruefen: pw => reauthenticateWithCredential(auth.currentUser, EmailAuthProvider.credential(auth.currentUser.email, pw)),
    abmelden: () => signOut(auth), weg: () => deleteUser(auth.currentUser),
    lesen: async pfad => { const s = await getDoc(d(pfad)); return s.exists() ? s.data() : null; },
    alle: async pfad => Object.fromEntries((await getDocs(collection(db, pfad))).docs.map(s => [s.id, s.data()])),
    schreiben: (pfad, daten) => setDoc(d(pfad), daten, { merge: true }), entfernen: pfad => deleteDoc(d(pfad)), LEER: deleteField(),
  };
}
