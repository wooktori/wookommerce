import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyDgVRRXdfsu__hrf2U1Ax52kIEvciex5Qc",
  authDomain: "wookommerce-c081a.firebaseapp.com",
  projectId: "wookommerce-c081a",
  storageBucket: "wookommerce-c081a.firebasestorage.app",
  messagingSenderId: "741848838851",
  appId: "1:741848838851:web:0b23ba8adfb54a8ec42876",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export default app;
