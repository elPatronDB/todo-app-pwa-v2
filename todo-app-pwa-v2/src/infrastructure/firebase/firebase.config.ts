import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  projectId: "todo-pwa-app2-db",
  appId: "1:840893190535:web:1a864c8efc00d77d9d8322",
  storageBucket: "todo-pwa-app2-db.firebasestorage.app",
  apiKey: "AIzaSyBJOQxLJIcQNwuGmYaW6S9B4CfsfXCukZY",
  authDomain: "todo-pwa-app2-db.firebaseapp.com",
  messagingSenderId: "840893190535",
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
