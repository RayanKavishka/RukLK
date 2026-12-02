import {
  View,
  Text,
  Image,
  Pressable,
  StyleSheet,
  TextInput,
  TouchableOpacity,
} from "react-native";
import { Search } from "lucide-react-native";
import useLang from "@/hooks/useLang";
import useTranslation from "@/hooks/useTranslation";
import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useLoader } from "@/hooks/useLoader";
import { getCurrentUser } from "@/service/user.service";
import { showError } from "@/utils/toast";
import { router } from "expo-router";

const AppHeader = () => {
  const { lang, setLang } = useLang();
  const { t } = useTranslation();
  const [profilePic, setProfilePic] = useState<string>("");
  const { user } = useAuth();
  const { showLoader, hideLoader } = useLoader();

  useEffect(() => {
    if (!user) return;

    let cancelled = false;

    const loadUser = async () => {
      try {
        showLoader();
        const res = await getCurrentUser();

        if (cancelled) return;

        if (!res) {
          showError(t.somethingWrong);
          return;
        }

        hideLoader();

        setProfilePic(res.profilePic ?? "");

      } catch {
        if (!cancelled) showError(t.somethingWrong);

      } finally {
        hideLoader();
      }
    };

    loadUser();

    return () => {
      cancelled = true;
    };
  }, [user?.uid]);

  return (
    <View style={styles.container}>
      {/* Logo */}
      <TouchableOpacity
        onPress={() => router.replace("/profile")}
      >
        <Image
        source={{ uri: profilePic }}
        style={styles.logo}
        accessibilityLabel="RukLK"
      />
      </TouchableOpacity>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <TextInput
          placeholder={t.searchPlaceholder}
          placeholderTextColor="#8A948D"
          style={styles.searchInput}
        />

        <Pressable
          onPress={() => console.log("Search pressed")}
          style={styles.searchButton}
        >
          <Search size={17} color="#FFFFFF" />
        </Pressable>
      </View>

      {/* Language Toggle */}
      <View style={styles.languageContainer}>
        {(["en", "සිං"] as const).map((language) => (
          <Pressable
            key={language}
            onPress={() => setLang(language)}
            style={[
              styles.languageButton,
              lang === language && styles.activeLanguage,
            ]}
          >
            <Text
              style={[
                styles.languageText,
                lang === language && styles.activeLanguageText,
                lang === language && { fontWeight: "bold" },
              ]}
            >
              {language === "en" ? "EN" : "සිං"}
            </Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 68,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    gap: 8,
    backgroundColor: "#E3F5D0",
  },

  logo: {
    width: 38,
    height: 38,
    borderRadius: 7,
  },

  searchContainer: {
    flex: 1,
    minWidth: 0,
    height: 44,
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    paddingHorizontal: 8,
    borderRadius: 11,
    backgroundColor: "#FFFFFF",
  },

  searchInput: {
    flex: 1,
    paddingLeft: 5,
    minWidth: 0,
    fontSize: 12,
    color: "#202820",
    paddingVertical: 1,
  },

  searchButton: {
    width: 32,
    height: 32,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 8,
    backgroundColor: "#1E6B2E",
  },

  languageContainer: {
    flexDirection: "row",
    padding: 2,
    borderRadius: 9,
    backgroundColor: "#F1F5F1",
  },

  languageButton: {
    paddingHorizontal: 6,
    paddingVertical: 8,
    borderRadius: 7,
  },

  activeLanguage: {
    backgroundColor: "#1E6B2E",
  },

  languageText: {
    fontSize: 10,
    fontWeight: "700",
    color: "#3F4A43",
  },

  activeLanguageText: {
    color: "#FFFFFF",
  },
});

export default AppHeader;
