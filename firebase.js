// Firebase App (the core Firebase SDK)
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.3.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.3.0/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.3.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyDaRjjUKVL8x3PVHud2836B1oapl_tceuM",
  authDomain: "forms-855a3.firebaseapp.com",
  projectId: "forms-855a3",
  storageBucket: "forms-855a3.appspot.com",
  messagingSenderId: "850922286460",
  appId: "1:850922286460:web:3a30e3a962d00179ba88f9",
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
