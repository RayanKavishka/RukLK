import { AuthProvider } from "@/context/AuthContext";
import { LoaderProvider } from "@/context/LoaderContext";
import { Slot } from "expo-router";
import Toast from "react-native-toast-message";
import "../global.css";
import LangProvider from "@/context/LangContext";

const RootLayout = () => {
  return (
    <>
      <LoaderProvider>
        <AuthProvider>
          <LangProvider>
            <Slot />
            <Toast />
          </LangProvider>
        </AuthProvider>
      </LoaderProvider>
    </>
  );
};

export default RootLayout;
