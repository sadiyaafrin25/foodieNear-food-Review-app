// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
import { getAuth } from "firebase/auth";
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAxwz73t6CJGbxlyQ761R5ZyKwilWmqV_w",
  authDomain: "foodie-near-food-review-app.firebaseapp.com",
  projectId: "foodie-near-food-review-app",
  storageBucket: "foodie-near-food-review-app.firebasestorage.app",
  messagingSenderId: "495868983167",
  appId: "1:495868983167:web:d68fbb5d791025f3090c4a"
};

// Initialize Firebase
 const app = initializeApp(firebaseConfig);
 export const auth = getAuth(app);