import { StatusBar } from "expo-status-bar";
import { ReactNode } from "react";
import { SafeAreaView } from "react-native-safe-area-context";


interface ScreenProps {
    children: ReactNode;
    bg: string; 
    dark: boolean;
}

const Screen = ({ children, bg, dark = true }: ScreenProps) => {
    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: bg }} edges={["top"]}>
            <StatusBar style={dark ? "dark" : "light"} />
            {children}
        </SafeAreaView>
    );
}



export default Screen;