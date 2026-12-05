import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
    updateProfile,
} from "firebase/auth";

import { doc, serverTimestamp, setDoc } from "firebase/firestore";

import { auth, db } from "../config/firebase";
import { getFirebaseErrorMessage } from "@/utils/firebaseError";
import { UserRole } from "./user.service";

export const registerUser = async (
    fullName: string,
    email: string,
    password: string,
) => {
    try {
        const userCredential = await createUserWithEmailAndPassword(
            auth,
            email.trim().toLowerCase(),
            password,
        );

        const user = userCredential.user;

        // Update Firebase Auth profile
        await updateProfile(user, {
            displayName: fullName.trim(),
        });

        await setDoc(doc(db, "users", user.uid), {
            uid: user.uid,
            fullName: fullName.trim(),
            email: user.email,
            role: UserRole.CUSTOMER,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
        });

    } catch (error) {
        console.error("Error in registerUser()", error);
        throw new Error(getFirebaseErrorMessage(error));
    }
};


export const loginUser = async (email: string, password: string) => {
    try {
    await signInWithEmailAndPassword(
        auth,
        email.trim().toLowerCase(),
        password,
    );

    } catch (error) {
        console.error("Error in loginUser()", error);
        throw new Error(getFirebaseErrorMessage(error));
    }
};


export const logoutUser = async () => {
    await signOut(auth);
};
