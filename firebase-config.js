import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyCx27NBdKbyA1_0aCCvKlIYy-fRjbLfujY",
    authDomain: "snapu-kada.firebaseapp.com",
    projectId: "snapu-kada",
    storageBucket: "snapu-kada.firebasestorage.app",
    messagingSenderId: "882840548351",
    appId: "1:882840548351:web:e19b928dedb345426cadca",
    measurementId: "G-9TNV3CC3NR"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);