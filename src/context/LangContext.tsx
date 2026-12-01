import AsyncStorage from "@react-native-async-storage/async-storage";
import { createContext, ReactNode, useEffect, useState } from "react"


type Language = "en" | "සිං"

export type LangContextProps = {
    lang: Language;
    setLang: (lang: Language) => void;
}

export const LangContext = createContext<LangContextProps>({
    lang: "en",
    setLang: () => {}
})

const LangProvider = ({ children }: { children: ReactNode }) => {
    const [lang, setLang] = useState<Language>("en");

    useEffect(() => {
        AsyncStorage.setItem("APP_LANGUAGE", lang);

    }, [lang]);

    return (
        <LangContext.Provider value={{ lang, setLang }}>
            {children}
        </LangContext.Provider>
    )
}



export default LangProvider;