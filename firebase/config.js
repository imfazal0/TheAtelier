// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDZ55CJ8gt1XC9_5rFnhrYWtH8TUUDVk4A",
  authDomain: "theatelier-241ea.firebaseapp.com",
  projectId: "theatelier-241ea",
  storageBucket: "theatelier-241ea.firebasestorage.app",
  messagingSenderId: "884558845532",
  appId: "1:884558845532:web:dbb54dadecfd0c290ff899",
  measurementId: "G-1S929FZBC8"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);