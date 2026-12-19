import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

// These values identify your Firebase project and are safe to ship in a web app.
const firebaseConfig = {
  apiKey: "AIzaSyDdSDqIVF20JVEdmQC_-PhNN5aZ5NsfKU0",
  authDomain: "chat-website-9417a.firebaseapp.com",
  // Copy the exact URL shown at the top of Realtime Database → Data.
  // If it ends in firebasedatabase.app (not firebaseio.com), paste that one here.
  databaseURL: "https://chat-website-9417a-default-rtdb.firebaseio.com",
  projectId: "chat-website-9417a",
  storageBucket: "chat-website-9417a.firebasestorage.app",
  messagingSenderId: "831367283470",
  appId: "1:831367283470:web:b034aadab940eb3f27cd5f",
};

const app = initializeApp(firebaseConfig);

// Only the Realtime Database is used: chat messages and the user list.
// No Firebase Authentication, no email, no Firestore.
export const rtdb = getDatabase(app);
