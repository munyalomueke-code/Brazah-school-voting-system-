
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyB2DkGhy_yKw3qtc0FpsbNJknCh6OTgMqc",
  authDomain: "brazah-voting-app.firebaseapp.com",
  projectId: "brazah-voting-app",
  storageBucket: "brazah-voting-app.firebasestorage.app",
  messagingSenderId: "623058657073",
  appId: "1:623058657073:web:13486117b37d7d62391a10",
  measurementId: "G-N92B2HHSCH"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
