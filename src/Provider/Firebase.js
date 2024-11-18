// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDeoXJVVsYJXNZ_nlGldzTGZYGY1qQU2Wc",
  authDomain: "assignment-9-5d23d.firebaseapp.com",
  projectId: "assignment-9-5d23d",
  storageBucket: "assignment-9-5d23d.firebasestorage.app",
  messagingSenderId: "685045830555",
  appId: "1:685045830555:web:49e63cb60b863b488ac73e"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);