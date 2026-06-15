import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyCk-5RFntvU6I5pkS3JVtyLwvohqggytJk",
  authDomain: "minatechsoft.firebaseapp.com",
  projectId: "minatechsoft",
  storageBucket: "minatechsoft.firebasestorage.app",
  messagingSenderId: "771029095935",
  appId: "1:771029095935:web:729a59d7211fbb3797c3ca",
  measurementId: "G-DFGYQ77ML8"
};

// Avoid re-initialising on hot reload
const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export default app;
