import AppHeader from "@/components/AppHeader";
import Screen from "@/components/Screen";
import useTranslation from "@/hooks/useTranslation";
import { MaterialIcons } from "@react-native-vector-icons/material-icons";
import { BlurView } from "expo-blur";
import { Tabs } from "expo-router";
import { ColorValue, Platform, Pressable, StyleSheet, View } from "react-native";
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
    size={focused ? 28 : 24}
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
          alignSelf: "stretch",
          marginHorizontal: 2,
          height: 56,
          borderRadius: 28,
          alignItems: "center",
          justifyContent: "center",
          gap: 2,
          backgroundColor: focused ? "rgba(30,107,46,0.12)" : "transparent",
          borderWidth: focused ? StyleSheet.hairlineWidth : 0,
          borderColor: "rgba(255,255,255,0.9)",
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
          tabBarInactiveTintColor: "#1F2937",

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
            left: 24,
            right: 24,
            bottom: Math.max(insets.bottom, 12),
            marginLeft: 30,
            marginRight: 30,
            height: 68,
            paddingHorizontal: 6,
            paddingTop: 0,
            paddingBottom: 0,
            borderTopWidth: 0,
            backgroundColor: "transparent",
            elevation: 0,
          },

          tabBarButton: (props) => <CustomTabButton {...props} />,

          tabBarBackground: () => (
            <View
              style={[
                StyleSheet.absoluteFill,
                {
                  borderRadius: 34,
                  shadowColor: "#0A2414",
                  shadowOpacity: 0.15,
                  shadowRadius: 20,
                  shadowOffset: { width: 0, height: 8 },
                },
              ]}
            >
              <BlurView
                intensity={Platform.OS === "ios" ? 60 : 90}
                tint="systemUltraThinMaterialLight"
                experimentalBlurMethod="dimezisBlurView"
                style={{
                  flex: 1,
                  borderRadius: 34,
                  overflow: "hidden",
                  backgroundColor:
                    Platform.OS === "ios"
                      ? "rgba(255,255,255,0.35)"
                      : "rgba(255,255,255,0.55)",
                  borderWidth: 1,
                  borderColor: "rgba(255,255,255,0.85)",
                }}
              />
            </View>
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