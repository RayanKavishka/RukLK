import { useAuth } from "@/hooks/useAuth";
import { useLoader } from "@/hooks/useLoader";
import { Redirect } from "expo-router";
import { useEffect } from "react";

const IndexScreen = () => {

    const { user, loading } = useAuth();
    const { showLoader, hideLoader } = useLoader();

    useEffect(() => {
        if (loading) {
            showLoader();
            
        } else {
            hideLoader();
        }

        return () => hideLoader();

    }, [loading]);

    if (loading) {
        return null;
    }

    if (!user) {
        return <Redirect href="/landing" />;
    }

    return <Redirect href="/home" />;
};

export default IndexScreen;