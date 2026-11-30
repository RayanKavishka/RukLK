import Screen from "@/components/Screen";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { cssInterop } from "nativewind";
import { Image, Text, TouchableOpacity, View } from "react-native";

// Lets className drive the gradient's style.
cssInterop(LinearGradient, { className: "style" });

const LandingScreen = () => {
  const router = useRouter();

  return (
    <Screen bg="#2E8B2E" dark={false}>
      <View className="flex-1 bg-[#1B5E2A]">
        {/* Background gradient + soft center glow */}
        <LinearGradient
          colors={["#2E8B2E", "#1B5E2A"]}
          className="absolute inset-0"
        />
        <View className="absolute left-1/2 top-[108px] -ml-[230px] h-[460px] w-[460px] rounded-full bg-[#8ED10F] opacity-30" />
        <View className="absolute left-1/2 top-[178px] -ml-[160px] h-[320px] w-[320px] rounded-full bg-[#8ED10F] opacity-30" />

        {/* Logo + tagline */}
        <View className="items-center pt-28">
          <Image
            source={require("@/assets/images/icon.png")}
            className="h-[220px] w-[220px] rounded-[50px] shadow-2xl shadow-black/40"
            accessibilityLabel="RukLK"
          />
          <View className="mt-9 items-center">
            <Text className="text-sm font-semibold leading-8 text-white">
              Trees · Fruits · Services
            </Text>
            <Text className="text-sm font-semibold leading-8 text-white">
              රුක් · පළතුරු · සේවා
            </Text>
            <Text className="text-sm font-semibold leading-8 text-white">
              மரம் · பழம் · சேவை
            </Text>
          </View>
        </View>

        {/* Buttons */}
        <View className="absolute inset-x-6 bottom-12 gap-3">
          <TouchableOpacity
            onPress={() => router.push("/login")}
            activeOpacity={0.8}
            className="h-14 items-center justify-center rounded-2xl bg-[#B4FF5C]"
          >
            <Text className="text-base font-extrabold text-[#0A2414]">
              Sign In
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => router.push("/register")}
            activeOpacity={0.8}
            className="h-14 items-center justify-center rounded-2xl border-2 border-white"
          >
            <Text className="text-base font-extrabold text-white">
              Create Account
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </Screen>
  );
};



export default LandingScreen;