import { db } from "@/config/firebase";
import { getFirebaseErrorMessage } from "@/utils/firebaseError";
import { getPublicImageUrl } from "@/utils/uploadImage";
import { getAuth } from "firebase/auth";
import {
  collection,
  doc,
  getDoc,
  getDocs,
  query,
  updateDoc,
  where,
} from "firebase/firestore";
import { ServiceCategory } from "./category.service";

export enum UserRole {
  CUSTOMER = "CUSTOMER",
  SERVICE_PROVIDER = "SERVICE_PROVIDER",
}

export interface IUser {
  uid: string;
  fullName: string;
  email: string;
  phoneNo: string;
  whatsAppNo: string;
  profilePic: string;
}

export interface FullUser {
  uid: string;
  fullName: string;
  email: string;
  phoneNo: string;
  whatsAppNo: string;
  profilePic: string;
  serviceCategory?: ServiceCategory;
  address?: string;
  serviceImgUrl?: string;
}

const isRemoteUrl = (uri?: string | null): uri is string =>
  !!uri && /^https?:\/\//i.test(uri);

export const updateUserProfile = async (userDetails: IUser) => {
  try {
    const user = getAuth().currentUser;

    if (!user) {
      throw new Error("Authentication required.");
    }

    const userRef = doc(db, "users", user.uid);

    if (user.email !== userDetails.email) {
      const q = query(
        collection(db, "users"),
        where("email", "==", userDetails.email),
      );

      const snapshot = await getDocs(q);

      if (!snapshot.empty) {
        throw new Error("Email has already been used.");
      }
    }

    if (userDetails.phoneNo) {
      const q = query(
        collection(db, "users"),
        where("phoneNo", "==", userDetails.phoneNo),
      );

      const snapshot = await getDocs(q);

      const phoneAlreadyUsed = snapshot.docs.some(
        (document) => document.id !== user.uid,
      );

      if (phoneAlreadyUsed) {
        throw new Error("Phone number has already been used.");
      }
    }

    const profilePicUrl = isRemoteUrl(userDetails.profilePic)
      ? userDetails.profilePic
      : await getPublicImageUrl(userDetails.profilePic, user.uid);

    await updateDoc(userRef, {
      role: UserRole.CUSTOMER,
      fullName: userDetails.fullName,
      phoneNo: userDetails.phoneNo,
      whatsAppNo: userDetails.whatsAppNo,
      profilePicUrl: profilePicUrl,
    });
  } catch (error) {
    console.error("Profile update failed:", error);
    throw new Error(getFirebaseErrorMessage(error));
  }
};

export const getCurrentUser = async (): Promise<FullUser> => {
  try {
    const user = getAuth().currentUser;

    if (!user) {
      throw new Error("Authentication required.");
    }

    const userRef = doc(db, "users", user.uid);

    const data = (await getDoc(userRef)).data() ?? {};

    return {
      uid: user.uid,
      ...data,
      profilePic: data.profilePicUrl ?? data.profilePic ?? "",
      
    } as FullUser;
    
  } catch (error) {
    console.error("Error in getCurrentUser()", error);
    throw new Error(getFirebaseErrorMessage(error));
  }
};