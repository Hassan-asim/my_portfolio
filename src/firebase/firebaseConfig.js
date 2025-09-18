// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
import { getStorage } from 'firebase/storage';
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
let app;
let db, auth, storage, analytics;

try {
  app = initializeApp(firebaseConfig);
  db = getFirestore(app);
  auth = getAuth(app);
  storage = getStorage(app);
  // Disable analytics to prevent measurement ID errors
  // analytics = getAnalytics(app);
  analytics = null;
} catch (error) {
  // Firebase initialization failed - app will work without Firebase
  console.warn('Firebase initialization failed, running in offline mode:', error.message);
  db = null;
  auth = null;
  storage = null;
  analytics = null;
}

// Export Firebase services
export { db, auth, storage, analytics };
