import { initializeApp } from "firebase/app";

import {
  initializeAuth,
  // @ts-expect-error Missing React Native export in Firebase TypeScript declarations
  getReactNativePersistence,
} from "firebase/auth";

import AsyncStorage from "@react-native-async-storage/async-storage";
import { getFirestore } from "firebase/firestore";



const firebaseConfig = {
  apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: "ruklk-2026",
  storageBucket: "ruklk-2026.firebasestorage.app",
  messagingSenderId: "268269185109",
  appId: "1:268269185109:web:8be993dbb6cb6681294cdc",
  measurementId: "G-RJ010P22BG"
};

const app = initializeApp(firebaseConfig);

export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});

export const db = getFirestore(app);


// const analytics = getAnalytics(app);