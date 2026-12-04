import AppText from "@/components/AppText";
import ProviderCard from "@/components/ProviderCard";
import { translation } from "@/constants/translation";
import { useLoader } from "@/hooks/useLoader";
import useTranslation from "@/hooks/useTranslation";
import { getNewestFiveServices } from "@/services/category.service";
import { FullUser, getCurrentUser } from "@/services/user.service";
import { showError } from "@/utils/toast";
import { useFocusEffect, useRouter } from "expo-router";
import {
  Apple,
  ArrowRight,
  Store,
  TreePine,
  type LucideIcon,
} from "lucide-react-native";
import { useCallback, useState } from "react";
import { ActivityIndicator, Pressable, ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type Key = keyof typeof translation.en;

const TINT = {
  green: { bg: "#E3F5D0", fg: "#1E6B2E" },
  gold: { bg: "#FFF1D1", fg: "#A86B00" },
  lime: { bg: "#EAF8D5", fg: "#3C7D12" },
};
type Tint = keyof typeof TINT;

const CARD_SHADOW = {
  shadowColor: "#0A2414",
  shadowOpacity: 0.08,
  shadowRadius: 12,
  shadowOffset: { width: 0, height: 4 },
  elevation: 3,
} as const;

const HomeScreen = () => {
  const { t } = useTranslation();
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const [newProviders, setNewProviders] = useState<FullUser[]>([]);
  const [currentUser, setCurrentUser] = useState<FullUser | null>(null);
  const [loading, setLoading] = useState(true);
  const { showLoader, hideLoader } = useLoader();

  useFocusEffect(
    useCallback(() => {
      let isActive = true;

      const fetchHomeScreenDetails = async () => {
        try {
          showLoader();
          const res = await getNewestFiveServices();
          const me = await getCurrentUser();

          if (isActive) {
            setNewProviders(res);
            setCurrentUser(me);
          }
          hideLoader();

        } catch (error) {
          console.error(error);
          showError(t.somethingWrong);

        } finally {
          if (isActive) {
            hideLoader();
          }
        }
      };

      fetchHomeScreenDetails();

      return () => {
        isActive = false;
      };
    }, [])
  );

  const categories: {
    key: string;
    label: string;
    Icon: LucideIcon;
    tint: Tint;
  }[] = [
    { key: "cutting", label: t.treeCutting, Icon: TreePine, tint: "green" },
    { key: "harvesting", label: t.fruitHarvesting, Icon: Apple, tint: "gold" },
    { key: "selling", label: t.fruitMarketplace, Icon: Store, tint: "lime" },
  ];

  const handleFilterServices = (key: string) => {
    if (key === "cutting") {
      router.push("/home/cutting");

    } else if (key === "harvesting") {
      router.push("/home/harvesting");

    } else if (key === "selling") {
      router.push("/home/selling");

    } else {
      router.push("/home");
    }
  };

  const getGreetings = () => {
    const hours = new Date().getHours();

    if (hours >= 5 && hours < 12) return t.goodMorning;
    if (hours >= 12 && hours < 17) return t.goodAfternoon;
    if (hours >= 17 && hours < 21) return t.goodEvening;
    return t.goodNight;
  };

  return (
    <View className="flex-1 bg-[#E3F5D0]">
      <ScrollView
        className="flex-1"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: 68 + Math.max(insets.bottom, 16) + 28,
        }}
      >
        {/* Greeting */}
        <View className="items-start justify-center px-5 pb-4 pt-1">
          <AppText variant="eyebrow">{getGreetings()}</AppText>
          <AppText variant="display">{currentUser?.fullName}</AppText>
        </View>

        {/* Promo banner */}
        <View
          className="mx-4 h-[164px] justify-between overflow-hidden rounded-[28px] bg-[#1B5E2A] p-5"
          style={{
            shadowColor: "#0A2414",
            shadowOpacity: 0.25,
            shadowRadius: 16,
            shadowOffset: { width: 0, height: 8 },
            elevation: 6,
          }}
        >
          <View className="absolute -top-10 right-5 h-[130px] w-[130px] rounded-full bg-[#8ED10F] opacity-30" />
          <View className="absolute -bottom-12 -right-6 h-[130px] w-[130px] rounded-full bg-[#5FAF3A] opacity-60" />
          <View className="absolute bottom-6 right-24 h-9 w-9 rounded-full bg-white opacity-10" />

          <AppText variant="banner" className="max-w-[250px]">
            {t.banner}
          </AppText>

          <Pressable
            onPress={() => router.push("/explore")}
            accessibilityRole="button"
            className="min-h-[44px] flex-row items-center justify-center gap-2 self-start rounded-full bg-[#B4FF5C] pl-5 pr-4 active:opacity-80"
          >
            <AppText variant="button">{t.bookNow}</AppText>
            <ArrowRight size={18} strokeWidth={2.6} color="#1B5E2A" />
          </Pressable>
        </View>

        {/* Main categories */}
        <View className="mt-5 flex-row gap-3 px-4">
          {categories.map(({ key, label, Icon, tint }) => (
            <Pressable
              key={key}
              onPress={() => handleFilterServices(key)}
              accessibilityRole="button"
              accessibilityLabel={label}
              className="min-h-[44px] flex-1 items-center gap-2.5 rounded-3xl border border-white/80 bg-white px-1.5 py-4 active:opacity-80"
              style={CARD_SHADOW}
            >
              <View
                className="h-[54px] w-[54px] items-center justify-center rounded-[18px]"
                style={{ backgroundColor: TINT[tint].bg }}
              >
                <Icon size={28} strokeWidth={2.2} color={TINT[tint].fg} />
              </View>
              <AppText variant="label">{label}</AppText>
            </Pressable>
          ))}
        </View>

        {/* Newest providers */}
        <View className="mt-6 flex-row items-center justify-between px-5">
          <AppText variant="heading">{t.newProviders}</AppText>
        </View>

        <View className="px-4 pt-2">
          {loading && newProviders.length === 0 ? (
            <View className="items-center justify-center py-10">
              <ActivityIndicator size="large" color="#1E6B2E" />
            </View>
          ) : (
            newProviders.map((pro) => (
              <ProviderCard key={pro.uid} provider={pro} />
            ))
          )}
        </View>
      </ScrollView>
    </View>
  );
};



export default HomeScreen;