import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDtYCPLgBn2TML7_1a2Uz3xWn0_gUJ_a9c",
  authDomain: "rickmortyapp-5e09b.firebaseapp.com",
  projectId: "rickmortyapp-5e09b",
  storageBucket: "rickmortyapp-5e09b.firebasestorage.app",
  messagingSenderId: "89568314021",
  appId: "1:89568314021:web:349e8c58d8f618d9b9434c",
  measurementId: "G-7L503MSX15",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
