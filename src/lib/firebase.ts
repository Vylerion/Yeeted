// Import the functions you need from the SDKs you need
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  "projectId": "autoverse-2v2ua",
  "appId": "1:884961863952:web:5875f2446229b59d09dd95",
  "storageBucket": "autoverse-2v2ua.firebasestorage.app",
  "apiKey": "AIzaSyCqPgSFlZhrtR122ARoJoKhVztNseAq1M0",
  "authDomain": "autoverse-2v2ua.firebaseapp.com",
  "measurementId": "",
  "messagingSenderId": "884961863952"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);

export { app, auth };
