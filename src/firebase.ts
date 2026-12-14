import { initializeApp, getApps, getApp } from "firebase/app";
import { initializeAuth, getAuth } from "firebase/auth";
// @ts-ignore
import { getReactNativePersistence } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import AsyncStorage from "@react-native-async-storage/async-storage";

const firebaseConfig = {
  apiKey: "AIzaSyA0CoNLcpkoN6Zwety4ahKuw-0JeMIZLXo",
  authDomain: "realcastillareportes.firebaseapp.com",
  projectId: "realcastillareportes",
  storageBucket: "realcastillareportes.firebasestorage.app",
  messagingSenderId: "221019092752",
  appId: "1:221019092752:web:7695e81026962b26f31795",
};

const esNueva = getApps().length === 0;
const app = esNueva ? initializeApp(firebaseConfig) : getApp();

export const auth = esNueva
  ? initializeAuth(app, {
      persistence: getReactNativePersistence(AsyncStorage),
    })
  : getAuth(app);
export const db = getFirestore(app);
