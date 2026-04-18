// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDW3c1RWkxAwBm3qQZ0lIazgG7EEcIS7yg",
  authDomain: "game-invite-d036d.firebaseapp.com",
  projectId: "game-invite-d036d",
  storageBucket: "game-invite-d036d.firebasestorage.app",
  messagingSenderId: "189337514546",
  appId: "1:189337514546:web:a9ef9613da35502706422b",
  measurementId: "G-0WS4VJXGLP"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
export { db };