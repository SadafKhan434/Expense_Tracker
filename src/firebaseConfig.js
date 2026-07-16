// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getAuth} from 'firebase/auth';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCbIQIMC1ofR4zskI4qdRDwir8X-r_PfKw",
  authDomain: "expensetracker-ebac4.firebaseapp.com",
  projectId: "expensetracker-ebac4",
  storageBucket: "expensetracker-ebac4.firebasestorage.app",
  messagingSenderId: "846575464307",
  appId: "1:846575464307:web:ac36d1668deef0c0931f06"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);