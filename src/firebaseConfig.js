import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

// Firebase project credentials
const firebaseConfig = {
  apiKey: "AIzaSyBRPImKQyx-SGdjdpF7Wi0_qB-8Bp5zczs",
  authDomain: "midterm112000270.firebaseapp.com",
  projectId: "midterm112000270",
  storageBucket: "midterm112000270.firebasestorage.app",
  messagingSenderId: "948770279354",
  appId: "1:948770279354:web:b6207e6cd3aea7665bd783"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Authentication
export const auth = getAuth(app);

// Initialize Firestore Database
export const db = getFirestore(app);

// Initialize Cloud Storage
export const storage = getStorage(app);

export default app;
