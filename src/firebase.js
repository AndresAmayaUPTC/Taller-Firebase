import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDKmMNYcJqbFQThj8uKQXQdYh5Cn3Sh3yA",
  authDomain: "taller-electiva1-8a66e.firebaseapp.com",
  projectId: "taller-electiva1-8a66e",
  storageBucket: "taller-electiva1-8a66e.firebasestorage.app",
  messagingSenderId: "1085054201796",
  appId: "1:1085054201796:web:3ead71c4c74a4da3883e91"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);