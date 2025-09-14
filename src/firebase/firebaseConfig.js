// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
import { getAnalytics } from "firebase/analytics";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDFS-gvG9BTcBxoAe74a-VTSXYw8ERAASI",
  authDomain: "portfolio-a78ed.firebaseapp.com",
  projectId: "portfolio-a78ed",
  storageBucket: "portfolio-a78ed.appspot.com",
  messagingSenderId: "48489548478",
  appId: "1:48489548478:web:8f5c7259683f0a39a3acef",
  measurementId: "G-W2SCBV4L55"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize and export Firebase services
export const db = getFirestore(app);
export const auth = getAuth(app);
export const analytics = getAnalytics(app);
