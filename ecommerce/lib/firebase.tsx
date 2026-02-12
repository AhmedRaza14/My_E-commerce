// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getAuth} from "firebase/auth"
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAj5lhUF_C3t13lT5Jj8k2TRnyZx_tDKbo",
  authDomain: "e-commerce-5b6be.firebaseapp.com",
  projectId: "e-commerce-5b6be",
  storageBucket: "e-commerce-5b6be.firebasestorage.app",
  messagingSenderId: "450494255907",
  appId: "1:450494255907:web:124c90e6927ea8284d7296",
  measurementId: "G-EL5ZH45LV1"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth()