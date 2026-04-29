import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAl2LzZMxRsEVOS_NuL8fjvlM4OfX3oqM8",
  authDomain: "khedma-be1db.firebaseapp.com",
  projectId: "khedma-be1db",
  storageBucket: "khedma-be1db.appspot.com",
  messagingSenderId: "550330708098",
  appId: "1:550330708098:web:6e67ae1c673481cc31449b",
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const storage = getStorage(app);
export const auth = getAuth(app);