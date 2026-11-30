import { Slot } from "expo-router";
import Toast from "react-native-toast-message";
import "../global.css";

const RootLayout = () => {
  return (
    <>
      <Slot />
      <Toast />
    </>
  );
};

export default RootLayout;
