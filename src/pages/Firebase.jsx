// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCADtOf3es0tOawdAuRsB2WSxbaJlOZcso",
  authDomain: "auth-3107.firebaseapp.com",
  projectId: "auth-3107",
  storageBucket: "auth-3107.firebasestorage.app",
  messagingSenderId: "691690176174",
  appId: "1:691690176174:web:f253ce1c9c74f4eee2373f",
  measurementId: "G-51JMN76QET"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
 
 
 
 
 
 
 
 
 
 
export default app;

