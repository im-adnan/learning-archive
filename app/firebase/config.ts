import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyDbH3k2RcuGhcypL-Tk6Y6L4lOq8uPLzyA",
  authDomain: "mushk-e-bahar.firebaseapp.com",
  projectId: "mushk-e-bahar",
  storageBucket: "mushk-e-bahar.firebasestorage.app",
  messagingSenderId: "506389525948",
  appId: "1:506389525948:web:bb810e24c9c3ef3008e7b9",
  measurementId: "G-TLBEEBYMS0"
};

// Initialize Firebase
const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);
const storage = getStorage(app);

let analytics;
if (typeof window !== 'undefined') {
  analytics = getAnalytics(app);
}

export { app, db, auth, storage, analytics };

