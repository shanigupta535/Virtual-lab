// lib/firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
   apiKey: "AIzaSyDeOpgc2j314Vs75rF9I7r8tvQ_v4sj-PM",
  authDomain: "virtual-lab-95ea4.firebaseapp.com",
  databaseURL: "https://virtual-lab-95ea4-default-rtdb.firebaseio.com",
  projectId: "virtual-lab-95ea4",
  storageBucket: "virtual-lab-95ea4.firebasestorage.app",
  messagingSenderId: "757917480599",
  appId: "1:757917480599:web:d8acc2e38b5ba0789fdbd2",
  measurementId: "G-9MLMM7T7ST"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
