import AppText from "@/components/AppText";
import { translation } from "@/constants/translation";
import { useAuth } from "@/hooks/useAuth";
import useTranslation from "@/hooks/useTranslation";
import { useRouter } from "expo-router";
import {
  Apple,
  ArrowRight,
  BadgeCheck,
  ChevronRight,
  Citrus,
  Scissors,
  Sprout,
  Star,
  Store,
  TreePine,
  type LucideIcon,
} from "lucide-react-native";
import {
  Image,
  ImageSourcePropType,
  Pressable,
  ScrollView,
  View,
} from "react-native";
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

type Provider = {
  id: string;
  name: Key;
  service: Key;
  km: string;
  rating: string;
  price: string;
  Icon: LucideIcon;
  tint: Tint;
  image?: ImageSourcePropType;
};
type Fruit = {
  id: string;
  name: Key;
  place: Key;
  price: string;
  Icon: LucideIcon;
  tint: Tint;
  image?: ImageSourcePropType;
};

const PROVIDERS: Provider[] = [
  {
    id: "1",
    name: "sunilPerera",
    service: "coconutHarvesting",
    km: "1.8",
    rating: "4.8 (126)",
    price: "1,500",
    Icon: Sprout,
    tint: "green",
  },
  {
    id: "2",
    name: "kamalFernando",
    service: "treeCutting",
    km: "3.2",
    rating: "4.7 (89)",
    price: "4,000",
    Icon: Scissors,
    tint: "lime",
  },
  {
    id: "3",
    name: "raviSelvam",
    service: "jackfruitArecanut",
    km: "4.5",
    rating: "4.9 (212)",
    price: "1,800",
    Icon: Apple,
    tint: "gold",
  },
];

const FRUITS: Fruit[] = [
  {
    id: "1",
    name: "kingCoconut",
    place: "nugegoda",
    price: "150",
    Icon: Citrus,
    tint: "lime",
  },
  {
    id: "2",
    name: "jackfruit",
    place: "maharagama",
    price: "600",
    Icon: Apple,
    tint: "gold",
  },
  {
    id: "3",
    name: "coconut",
    place: "dehiwala",
    price: "120",
    Icon: Sprout,
    tint: "green",
  },
];

const fill = (text: string, value: string) => text.replace("{value}", value);

const HomeScreen = () => {
  const { t } = useTranslation();
  const { user } = useAuth();
  const router = useRouter();
  const insets = useSafeAreaInsets();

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
          <AppText variant="display">{user?.displayName}</AppText>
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

        {/* Nearby providers */}
        <View className="mt-6 flex-row items-center justify-between px-5">
          <AppText variant="heading">{t.nearbyProviders}</AppText>
          <Pressable
            onPress={() => router.push("/explore")}
            accessibilityRole="button"
            className="min-h-[44px] flex-row items-center justify-center gap-0.5"
          >
            <AppText variant="link">{t.seeAll}</AppText>
            <ChevronRight size={16} strokeWidth={2.5} color="#1E6B2E" />
          </Pressable>
        </View>

        <View className="gap-3 px-4">
          {PROVIDERS.map((p) => (
            <Pressable
              key={p.id}
              onPress={() => router.push("/explore")}
              className="flex-row items-center gap-3.5 rounded-3xl border border-white/80 bg-white p-3.5 active:opacity-80"
              style={CARD_SHADOW}
            >
              {/* Round avatar with verified badge in the corner */}
              <View className="relative">
                <View
                  className="h-16 w-16 items-center justify-center overflow-hidden rounded-full"
                  style={{ backgroundColor: TINT[p.tint].bg }}
                >
                  {p.image ? (
                    <Image
                      source={p.image}
                      className="h-16 w-16"
                      resizeMode="cover"
                    />
                  ) : (
                    <p.Icon
                      size={28}
                      strokeWidth={2.2}
                      color={TINT[p.tint].fg}
                    />
                  )}
                </View>
                <View className="absolute -bottom-0.5 -right-0.5 rounded-full bg-white p-px">
                  <BadgeCheck size={20} color="#1E6B2E" fill="#B4FF5C" />
                </View>
              </View>

              <View className="flex-1">
                <AppText variant="cardTitle" numberOfLines={1}>
                  {t[p.name]}
                </AppText>
                <AppText variant="caption" numberOfLines={1}>
                  {t[p.service]} · {fill(t.distanceKm, p.km)}
                </AppText>
                <View className="mt-1.5 flex-row items-center justify-between">
                  <View className="flex-row items-center gap-1 rounded-full bg-[#FFF8E1] px-2 py-0.5">
                    <Star size={12} color="#F5B301" fill="#F5B301" />
                    <AppText variant="caption">{p.rating}</AppText>
                  </View>
                  <AppText variant="price">
                    {fill(t.priceFrom, p.price)}
                  </AppText>
                </View>
              </View>
            </Pressable>
          ))}
        </View>

        {/* Recommended fruit sellers */}
        <View className="mt-6 flex-row items-center justify-between px-5">
          <AppText variant="heading">{t.recommendedSellers}</AppText>
          <Pressable
            onPress={() => router.push("/explore")}
            accessibilityRole="button"
            className="min-h-[44px] flex-row items-center justify-center gap-0.5"
          >
            <AppText variant="link">{t.seeAll}</AppText>
            <ChevronRight size={16} strokeWidth={2.5} color="#1E6B2E" />
          </Pressable>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{
            paddingHorizontal: 16,
            paddingBottom: 8,
            gap: 12,
          }}
        >
          {FRUITS.map((f) => (
            <Pressable
              key={f.id}
              onPress={() => router.push("/explore")}
              className="w-[160px] rounded-3xl border border-white/80 bg-white p-2 active:opacity-80"
              style={CARD_SHADOW}
            >
              <View
                className="h-[110px] items-center justify-center overflow-hidden rounded-[20px]"
                style={{ backgroundColor: TINT[f.tint].bg }}
              >
                {f.image ? (
                  <Image
                    source={f.image}
                    className="h-[110px] w-full"
                    resizeMode="cover"
                  />
                ) : (
                  <>
                    <View
                      className="absolute -right-6 -top-6 h-[90px] w-[90px] rounded-full opacity-40"
                      style={{ backgroundColor: TINT[f.tint].fg }}
                    />
                    <f.Icon size={44} strokeWidth={2} color={TINT[f.tint].fg} />
                  </>
                )}
              </View>
              <View className="gap-0.5 px-2 pb-2 pt-2.5">
                <AppText variant="cardTitle" numberOfLines={1}>
                  {t[f.name]}
                </AppText>
                <AppText variant="caption" numberOfLines={1}>
                  {t[f.place]}
                </AppText>
                <AppText variant="price" className="mt-1">
                  {fill(t.priceEach, f.price)}
                </AppText>
              </View>
            </Pressable>
          ))}
        </ScrollView>
      </ScrollView>
    </View>
  );
};

export default HomeScreen;
