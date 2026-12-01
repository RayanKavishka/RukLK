import { translation } from "@/constants/translation";
import useLang from "./useLang"

const useTranslation = () => {
    const { lang } = useLang();

    const t = translation[lang];

    return { t, lang };
}


export default useTranslation;