import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
const firebaseConfig = {
  apiKey: "AIzaSyBbJMyO00QYynSp6CeuvMF1Iisw4m8_O2s",
  authDomain: "arabia-cash.firebaseapp.com",
  projectId: "arabia-cash",
  storageBucket: "arabia-cash.firebasestorage.app",
  messagingSenderId: "653311683827",
  appId: "1:653311683827:web:f5859a2a4ad20e09619b86"
};
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
export default app;
