import { db } from "@/config/firebase";
import { getPublicImageUrl } from "@/utils/uploadImage";
import { getAuth } from "firebase/auth";
import { collection, doc, getDoc, getDocs, limit, orderBy, query, updateDoc, where } from "firebase/firestore";
import { UserRole } from "./user.service";
import { getFirebaseErrorMessage } from "@/utils/firebaseError";
import { SortDesc } from "lucide-react-native";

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


export const getNewestFiveServices = async (): Promise<any> => {
    try {
       const q = query(
            collection(db, "users"),
            where("role", "==", UserRole.SERVICE_PROVIDER),
            orderBy("createdAt", "desc"),
            limit(5)
        );

        const snapshot = await getDocs(q);

        return snapshot.docs.map((document) => ({
            uid: document.id,
            ...document.data()
        }));

    } catch(error) {
        console.error("Error in getNewestFiveServices()", error);
        throw new Error(getFirebaseErrorMessage(error));
    }
}


export const getServicesByServiceCategory = async (category: ServiceCategory): Promise<any> => {
    try {
        if (!category) {
            throw new Error("Please select service catgeory.");
        }

        const q = query(
            collection(db, "users"),
            where("role", "==", UserRole.SERVICE_PROVIDER),
            where("serviceCategory", "==", category)
        );

        const snapshot = await getDocs(q);

        return snapshot.docs.map((document) => ({
            uid: document.id,
            ...document.data()
        }));

    } catch(error) {
        console.error("Error in getServicesByServiceCategory()", error);
        throw new Error(getFirebaseErrorMessage(error));
    }
}


export const getServicesByLocation = async (location: string): Promise<any> => {
    try {
        if (!location?.trim()) {
            throw new Error("Please enter a location.");
        }

        const q = query(
            collection(db, "users"),
            where("role", "==", UserRole.SERVICE_PROVIDER)
        );

        const snapshot = await getDocs(q);

        return snapshot.docs
            .filter((document) => {
                const address = document.data().address;

                if (typeof address !== "string") return false;

                const locationsOfAddress = address
                    .split(/[,/]/)
                    .map((item: string) => item.trim().toLowerCase());

                return locationsOfAddress.some(
                    (city: string) => city === location.trim().toLowerCase()
                );
            })
            .map((doc) => ({
                uid: doc.id,
                ...doc.data()
            }));

    } catch (error) {
        console.error("Error in getServicesByLocation()", error);
        throw new Error(getFirebaseErrorMessage(error));
    }
};


export const getServicesByLocationAndCategory= async (location: string, category: ServiceCategory): Promise<any> => {
    try {
        if (!location?.trim()) {
            throw new Error("Please enter a location.");
        }

        const q = query(
            collection(db, "users"),
            where("role", "==", UserRole.SERVICE_PROVIDER),
            where("serviceCategory", "==", category)
        );

        const snapshot = await getDocs(q);

        return snapshot.docs
            .filter((document) => {
                const address = document.data().address;

                if (typeof address !== "string") return false;

                const locationsOfAddress = address
                    .split(/[,/]/)
                    .map((item: string) => item.trim().toLowerCase());

                return locationsOfAddress.some(
                    (city: string) => city === location.trim().toLowerCase()
                );
            })
            .map((doc) => ({
                uid: doc.id,
                ...doc.data()
            }));

    } catch (error) {
        console.error("Error in getServicesByLocationAndCategory()", error);
        throw new Error(getFirebaseErrorMessage(error));
    }
};