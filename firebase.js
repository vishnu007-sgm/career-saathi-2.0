// firebase.js

// Firebase SDK imports
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-analytics.js";
import { 
  getAuth, signInWithEmailAndPassword, createUserWithEmailAndPassword, 
  GoogleAuthProvider, signInWithPopup 
} from "https://www.gstatic.com/firebasejs/11.0.1/firebase-auth.js";
import { 
  getFirestore, doc, setDoc 
} from "https://www.gstatic.com/firebasejs/11.0.1/firebase-firestore.js";

// Firebase Config
const firebaseConfig = {
  apiKey: "AIzaSyB2QZqgyFZCtmy2z9ImGc7UukDVbxIjK6Q",
  authDomain: "one-stop-career-2b335.firebaseapp.com",
  projectId: "one-stop-career-2b335",
  storageBucket: "one-stop-career-2b335.firebasestorage.app",
  messagingSenderId: "538677861293",
  appId: "1:538677861293:web:1c7209859a784ed8955f24",
  measurementId: "G-J61JXKNLMH"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// Export Auth + Firestore
export const auth = getAuth(app);
export const db = getFirestore(app);
export const provider = new GoogleAuthProvider();

// Functions
export async function loginEmail(email, password) {
  return signInWithEmailAndPassword(auth, email, password);
}

export async function signupEmail(email, password, fullName) {
  const userCredential = await createUserWithEmailAndPassword(auth, email, password);
  const user = userCredential.user;

  // Save user full name in Firestore under "users" collection
  await setDoc(doc(db, "users", user.uid), {
    name: fullName,
    email: email
  });

  return userCredential;
}

export async function loginGoogle() {
  const result = await signInWithPopup(auth, provider);
  const user = result.user;

  // If first-time Google user, create Firestore doc
  await setDoc(doc(db, "users", user.uid), {
    name: user.displayName || "Unknown",
    email: user.email
  }, { merge: true });

  return result;
}
