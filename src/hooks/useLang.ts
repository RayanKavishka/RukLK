import { LangContext } from "@/context/LangContext"
import { useContext } from "react"

const useLang = () => {
    const context = useContext(LangContext);
    if (!context) {
    throw new Error("useLang must be used within a LangProvider")
  }
  return context
}


export default useLang;