// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDgVRRXdfsu__hrf2U1Ax52kIEvciex5Qc",
  authDomain: "wookommerce-c081a.firebaseapp.com",
  projectId: "wookommerce-c081a",
  storageBucket: "wookommerce-c081a.firebasestorage.app",
  messagingSenderId: "741848838851",
  appId: "1:741848838851:web:0b23ba8adfb54a8ec42876",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export default app;
