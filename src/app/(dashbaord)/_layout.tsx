import AppHeader from "@/components/AppHeader";
import Screen from "@/components/Screen";
import useTranslation from "@/hooks/useTranslation";
import { MaterialIcons } from "@react-native-vector-icons/material-icons";
import { BlurView } from "expo-blur";
import { Tabs } from "expo-router";
import { ColorValue, Pressable, StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type IconName = React.ComponentProps<typeof MaterialIcons>["name"];

const TabIcon = ({
  active,
  inactive,
  focused,
  color,
}: {
  active: IconName;
  inactive: IconName;
  focused: boolean;
  color: ColorValue;
}) => (
  <MaterialIcons
    name={focused ? active : inactive}
    size={focused ? 30 : 23}
    color={color}
  />
);

const CustomTabButton = ({
  children,
  accessibilityState,
  onPress,
  onLongPress,
  accessibilityLabel,
}: any) => {
  const focused = accessibilityState?.selected;

  return (
    <Pressable
      onPress={onPress}
      onLongPress={onLongPress}
      accessibilityRole="button"
      accessibilityState={accessibilityState}
      accessibilityLabel={accessibilityLabel}
      style={{
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <View
        style={{
          minWidth: 76,
          height: 52,
          paddingHorizontal: 12,
          borderRadius: 22,
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: focused ? "rgba(227,245,208,0.9)" : "transparent",
          borderWidth: focused ? 1 : 0,
          borderColor: "rgba(255,255,255,0.8)",
          gap: 2,
        }}
      >
        {children}
      </View>
    </Pressable>
  );
};

const DashboardLayout = () => {
  const insets = useSafeAreaInsets();

  const { t } = useTranslation();

  return (
    <Screen bg={"#E3F5D0"} dark={false}>
      <Tabs
        screenOptions={{
          header: () => <AppHeader />,

          tabBarActiveTintColor: "#1E6B2E",
          tabBarInactiveTintColor: "#3F4A43",

          tabBarLabelStyle: {
            fontSize: 11,
            fontWeight: "700",
            marginTop: 0,
          },

          tabBarItemStyle: {
            paddingVertical: 0,
          },

          tabBarStyle: {
            position: "absolute",
            left: 16,
            right: 16,
            bottom: Math.max(insets.bottom, 16) - 12,
            height: 68,
            marginLeft: 30,
            marginRight: 30,
            marginTop: 20,
            marginBottom: 0,
            paddingTop: 0,
            paddingBottom: 0,
            borderTopWidth: 0,
            backgroundColor: "transparent",
            elevation: 0,
            shadowColor: "#0A2414",
            shadowOpacity: 0.18,
            shadowRadius: 18,
            shadowOffset: { width: 0, height: 8 },
          },

          tabBarButton: (props) => <CustomTabButton {...props} />,

          tabBarBackground: () => (
            <BlurView
              intensity={100}
              tint="light"
              experimentalBlurMethod="dimezisBlurView"
              style={[
                StyleSheet.absoluteFill,
                {
                  borderRadius: 34,
                  overflow: "hidden",
                  backgroundColor: "rgba(255,255,255,0.25)",
                  borderWidth: 1,
                  borderColor: "rgba(255,255,255,0.75)",
                },
              ]}
            />
          ),
        }}
      >
        <Tabs.Screen
          name="home"
          options={{
            title: `${t.home}`,
            tabBarIcon: ({ color, focused }) => (
              <TabIcon
                active="other-houses"
                inactive="home"
                focused={focused}
                color={color}
              />
            ),
          }}
        />

        <Tabs.Screen
          name="explore"
          options={{
            title: `${t.explore}`,
            tabBarIcon: ({ color, focused }) => (
              <TabIcon
                active="travel-explore"
                inactive="explore"
                focused={focused}
                color={color}
              />
            ),
          }}
        />

        <Tabs.Screen
          name="profile"
          options={{
            title: `${t.profile}`,
            tabBarIcon: ({ color, focused }) => (
              <TabIcon
                active="face-retouching-natural"
                inactive="face"
                focused={focused}
                color={color}
              />
            ),
          }}
        />
      </Tabs>
    </Screen>
  );
};

export default DashboardLayout;
