import {
  View,
  Text,
  Image,
  Pressable,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Keyboard,
} from "react-native";
import { Search, User } from "lucide-react-native";
import useLang from "@/hooks/useLang";
import useTranslation from "@/hooks/useTranslation";
import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useLoader } from "@/hooks/useLoader";
import { getCurrentUser } from "@/services/user.service";
import { showError } from "@/utils/toast";
import { router } from "expo-router";

const AppHeader = () => {
  const { lang, setLang } = useLang();
  const { t } = useTranslation();
  const [profilePic, setProfilePic] = useState<string>("");
  const { user } = useAuth();
  const { showLoader, hideLoader } = useLoader();
  const [locationTxt, setLocationTxt] = useState<string>("");


  const handleLocationSearch = () => {
    const searchText = locationTxt === "" ? "colombo" : locationTxt;

    router.push({
      pathname: "/explore",
      params: {
        locationTxt: searchText
      }
    });

    setLocationTxt("");
    Keyboard.dismiss();
  }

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
      <TouchableOpacity
        activeOpacity={0.85}
        onPress={() => router.replace("/profile")}
        style={styles.avatar}
      >
        {profilePic ? (
          <Image
            source={{ uri: profilePic }}
            style={styles.avatarImage}
            resizeMode="cover"
            accessibilityLabel="RukLK"
          />
        ) : (
          <User size={26} color="#86EFAC" />
        )}
      </TouchableOpacity>

      <View style={styles.searchContainer}>
        <TextInput
          placeholder={t.searchLocation}
          placeholderTextColor="#8A948D"
          style={styles.searchInput}
          value={locationTxt}
          onChangeText={setLocationTxt}
        />

        <Pressable
          onPress={handleLocationSearch}
          style={styles.searchButton}
        >
          <Search size={17} color="#FFFFFF" />
        </Pressable>
      </View>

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
    paddingHorizontal: 14,
    gap: 10,
    backgroundColor: "#E3F5D0",
  },

  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    borderWidth: 2,
    borderColor: "#FFFFFF",
    backgroundColor: "#F0FDF4",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#0A2414",
    shadowOpacity: 0.2,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },

  avatarImage: {
    width: "100%",
    height: "100%",
    borderRadius: 25,
  },

  cameraBadge: {
    position: "absolute",
    bottom: -3,
    right: -3,
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: "#FFFFFF",
    backgroundColor: "#15803D",
    alignItems: "center",
    justifyContent: "center",
  },

  searchContainer: {
    flex: 1,
    minWidth: 0,
    height: 44,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingLeft: 14,
    paddingRight: 6,
    borderRadius: 22,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "rgba(30,107,46,0.12)",
    shadowColor: "#0A2414",
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 2,
  },

  searchInput: {
    flex: 1,
    minWidth: 0,
    fontSize: 13,
    color: "#202820",
    paddingVertical: 0,
  },

  searchButton: {
    width: 56,
    height: 32,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 16,
    backgroundColor: "#1E6B2E",
  },

  languageContainer: {
    flexDirection: "row",
    alignItems: "center",
    padding: 3,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.7)",
    borderWidth: 1,
    borderColor: "rgba(30,107,46,0.18)",
  },

  languageButton: {
    minWidth: 34,
    height: 30,
    paddingHorizontal: 8,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 16,
  },

  activeLanguage: {
    backgroundColor: "#1E6B2E",
    shadowColor: "#1E6B2E",
    shadowOpacity: 0.3,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },

  languageText: {
    fontSize: 11,
    fontWeight: "700",
    color: "#3F4A43",
  },

  activeLanguageText: {
    color: "#FFFFFF",
  },
});

export default AppHeader;