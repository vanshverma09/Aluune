// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCnViqEpsAapWi3zx11pAwYBeECZS1KRrc",
  authDomain: "aluune-56979.firebaseapp.com",
  projectId: "aluune-56979",
  storageBucket: "aluune-56979.firebasestorage.app",
  messagingSenderId: "378670236518",
  appId: "1:378670236518:web:0565d93b7d3459dc64fea7",
  measurementId: "G-H54XGTYZ2D"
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
