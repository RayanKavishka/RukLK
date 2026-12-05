import AsyncStorage from "@react-native-async-storage/async-storage";
import { getApp, getApps, initializeApp } from "firebase/app";
import {
  getAuth,
  initializeAuth,
  // @ts-ignore
  getReactNativePersistence,
} from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { Platform } from "react-native";

const firebaseConfig = {
  apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: "ruklk-2026",
  storageBucket: "ruklk-2026.firebasestorage.app",
  messagingSenderId: "268269185109",
  appId: "1:268269185109:web:8be993dbb6cb6681294cdc",
  measurementId: "G-RJ010P22BG",
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

function createAuth() {
  // Web and the server export step don't have React Native persistence
  if (Platform.OS === "web") return getAuth(app);

  try {
    return initializeAuth(app, {
      persistence: getReactNativePersistence(AsyncStorage),
    });
    
  } catch (e: any) {
    // Already initialized (Fast Refresh)
    if (e.code === "auth/already-initialized") return getAuth(app);
    throw e;
  }
}

export const auth = createAuth();
export const db = getFirestore(app);