// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyC6EEw95XvS7ARP1jffJgN0r6_GWAY8VpY",
  authDomain: "aluune-web.firebaseapp.com",
  projectId: "aluune-web",
  storageBucket: "aluune-web.firebasestorage.app",
  messagingSenderId: "381639551209",
  appId: "1:381639551209:web:b6bb6d19cb34eeb8096878",
  measurementId: "G-07JZLW47DB"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
const analytics = getAnalytics(app);
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);
// Fail fast instead of retrying for ~2 minutes if an upload can't complete.
storage.maxUploadRetryTime = 20000;

// Export Firebase instances for use throughout the app
export { app, analytics, auth, db, storage };
