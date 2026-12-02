import { db } from "@/config/firebase";
import { getPublicImageUrl } from "@/utils/uploadImage";
import { getAuth } from "firebase/auth";
import { doc, updateDoc } from "firebase/firestore";
import { UserRole } from "./user.service";
import { getFirebaseErrorMessage } from "@/utils/firebaseError";

export enum ServiceCategory {
    TREE_CUTTER = "TREE_CUTTER",
    FRUIT_HARVESTERS = "FRUIT_HARVESTERS",
    FRUIT_SELLERS = "FRUIT_SELLERS"
}

interface ServiceDetail {
    serviceCategory: ServiceCategory;
    address: string;
    image: string;
}

export const upgradeAsServiceProvider = async (serviceDetails: ServiceDetail) => {
    try {
        const user = getAuth().currentUser;

        if (!user) {
            throw new Error("Authentication required.");
        }

        const userRef = doc(db, "users", user.uid);

        const { image, ...details } = serviceDetails;

        const imageUrl = await getPublicImageUrl(image, user.uid);

        await updateDoc(userRef, {
            role: UserRole.SERVICE_PROVIDER,
            serviceCategory: details.serviceCategory,
            address: details.address,
            serviceImgUrl: imageUrl,
        });

    } catch (error) {
        console.error("Profile update failed:", error);
        throw new Error(getFirebaseErrorMessage(error));
    }
};