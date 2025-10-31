// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore"
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCO2OaW8rLrmqv-jZMAdqBZe6ddcNhm4wo",
  authDomain: "motorcykler-ea7ef.firebaseapp.com",
  projectId: "motorcykler-ea7ef",
  storageBucket: "motorcykler-ea7ef.firebasestorage.app",
  messagingSenderId: "568967463081",
  appId: "1:568967463081:web:2f488843db3b35611929b8"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app)

export { db }