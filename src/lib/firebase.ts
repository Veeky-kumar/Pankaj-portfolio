import { getFirestore } from "firebase/firestore";
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDVr_OK56VxkrkryIk_nKv3JBVtBpj3lqc",
  authDomain: "portfolio-web-49148.firebaseapp.com",
  projectId: "portfolio-web-49148",
  storageBucket: "portfolio-web-49148.firebasestorage.app",
  messagingSenderId: "297346821579",
  appId: "1:297346821579:web:7a547422be380eb4025a4e",
  measurementId: "G-N6D1383LM3"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// Initialize Cloud Firestore and get a reference to the service
export const db = getFirestore(app);
