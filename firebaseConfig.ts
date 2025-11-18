import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth"; 
import { getFirestore } from "firebase/firestore";


const firebaseConfig = {
  apiKey: "AIzaSyCZEn9FNTE3vqh9eTsIR3vZ-prKSX7syAQ",
  authDomain: "mahasiswa-db-7ef9a.firebaseapp.com",
  projectId: "mahasiswa-db-7ef9a",
  storageBucket: "mahasiswa-db-7ef9a.firebasestorage.app",
  messagingSenderId: "464127692320",
  appId: "1:464127692320:web:36f93f49d330d5f9573645"
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app); // Gunakan getAuth
export const db = getFirestore(app);
