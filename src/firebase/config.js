// src/firebase/config.js
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyD_4BeHSFKYgnhBLelQIiaBxarS-thKcaQ",
  authDomain: "ecommerce-e463b.firebaseapp.com",
  projectId: "ecommerce-e463b",
  storageBucket: "ecommerce-e463b.firebasestorage.app",
  messagingSenderId: "24898894266",
  appId: "1:24898894266:web:1d8424ef89e77b28d00583",
  measurementId: "G-KJDRPD0N7V"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize services
export const auth = getAuth(app);
export const db = getFirestore(app);


export default app;