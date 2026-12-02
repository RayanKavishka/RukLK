import { useRef } from "react";
import { PanResponder, Platform, Pressable, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import useTranslation from "@/hooks/useTranslation";
import { Stack, router } from "expo-router";

type StackHeaderProps = {
  title?: string;
  canGoBack: boolean;
};

const StackHeader = ({ title, canGoBack }: StackHeaderProps) => {
  const insets = useSafeAreaInsets();
  const { t } = useTranslation();

  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, g) =>
        g.dy > 8 && Math.abs(g.dy) > Math.abs(g.dx),
      onPanResponderRelease: (_, g) => {
        if (g.dy > 60 || g.vy > 0.8) {
          if (router.canGoBack()) router.back();
        }
      },
    })
  ).current;

  return (
    <View
      {...panResponder.panHandlers}
      style={{ paddingTop: Platform.OS === "android" ? insets.top : 0 }}
      className="w-full bg-[#E3F5D0] pb-3"
    >
      {/* drag handle */}
      <View className="items-center pb-2 pt-2.5">
        <View className="h-1.5 w-11 rounded-full bg-[#1E6B2E]/30" />
      </View>

      {/* full-width row: [ back ]   title   [ spacer ] */}
      <View className="w-full flex-row items-center justify-between px-5">
        <View className="flex-1 items-start">
          {canGoBack ? (
            <Pressable
              onPress={() => router.back()}
              hitSlop={10}
              className="h-10 flex-row items-center rounded-full bg-white/70 pl-2 pr-4 active:bg-white"
            >
              <Ionicons name="chevron-back" size={20} color="#1E6B2E" />
              <Text className="ml-0.5 text-[15px] font-semibold text-[#1E6B2E]">
                {"Back"}
              </Text>
            </Pressable>
          ) : null}
        </View>

        <Text
          numberOfLines={1}
          className="flex-[2] text-center text-lg font-bold text-[#1E6B2E]"
        >
          {title}
        </Text>

        <View className="flex-1" />
      </View>
    </View>
  );
};

const HomeLayout = () => {
  const { t } = useTranslation();

  return (
    <Stack
      screenOptions={{
        contentStyle: { backgroundColor: "#E3F5D0" },
        animation: "slide_from_bottom",
        header: ({ options, back }) => (
          <StackHeader title={options.title} canGoBack={!!back} />
        ),
      }}
    >
      <Stack.Screen
        name="index"
        options={{
          title: t.home,
          headerShown: false,
        }}
      />

      <Stack.Screen
        name="cutting"
        options={{
          title: t.treeCutting,
          headerShown: false,
          presentation: "modal",
          gestureEnabled: true,
        }}
      />

      <Stack.Screen
        name="harvesting"
        options={{
          title: t.fruitHarvesting,
          headerShown: false,
          presentation: "modal",
          gestureEnabled: true,
        }}
      />

      <Stack.Screen
        name="selling"
        options={{
          title: t.fruitMarketplace,
          headerShown: false,
          presentation: "modal",
          gestureEnabled: true,
        }}
      />
    </Stack>
  );
};

export default HomeLayout;