import useTranslation from "@/hooks/useTranslation";
import { Stack } from "expo-router";

const HomeLayout = () => {
  const { t } = useTranslation();

  return (
    <Stack
        screenOptions={{
          contentStyle: { backgroundColor: "#E3F5D0" },
          animation: "slide_from_bottom",

          headerStyle: { backgroundColor: "#E3F5D0" },
          headerShadowVisible: false,
          headerTintColor: "#1E6B2E",
          headerTitleStyle: { fontWeight: "700", color: "#1E6B2E" },
          headerBackButtonDisplayMode: "minimal",
        }}
      >
        <Stack.Screen
          name="index"
          options={{
            title: t.home,
            headerShown: false
          }}
        />

        <Stack.Screen
          name="searchServices"
          options={{
            title: t.rukLKServices || t.search,
          }}
        />
      </Stack>
  );
};

export default HomeLayout;
