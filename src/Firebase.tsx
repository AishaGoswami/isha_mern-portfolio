// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCYnB8QHJ6xkZhNTfdB_prfESeoi_AWjqQ",
  authDomain: "portfolio-2294a.firebaseapp.com",
  projectId: "portfolio-2294a",
  storageBucket: "portfolio-2294a.firebasestorage.app",
  messagingSenderId: "898247087717",
  appId: "1:898247087717:web:18d7d93cf9c30ee227d88c",
  measurementId: "G-MZ4F0NW8CD"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
