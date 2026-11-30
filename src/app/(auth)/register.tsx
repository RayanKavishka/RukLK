import Screen from "@/components/Screen";
import { useKeyboardVisible } from "@/hooks/useKeyboardVisible";
import { registerUser } from "@/service/auth.service";
import { showError, showSuccess } from "@/utils/toast";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

const RegisterScreen = () => {
  const router = useRouter();
  const keyboardVisible = useKeyboardVisible();
  const [fullName, setFullName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [confirmPass, setConfirmPass] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);

  const handleSignup = async () => {
    if (!fullName.trim() || !email.trim() || !password) {
      showError("Please fill in all fields.");
      return;
    }
    if (password !== confirmPass) {
      showError("Passwords do not match.");
      return;
    }

    try {
      setLoading(true);
      await registerUser(fullName.trim(), email.trim(), password);
      showSuccess("Your account has been created successfully.");
      router.replace("/login");

    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Something went wrong.";
      showError(message);
      
    } finally {
      setLoading(false);
    }
  };

  return (
    <Screen bg="#1B5E2A" dark={false}>
      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <View className="flex-1">
          {/* Green header */}
          <View className="overflow-hidden bg-[#1B5E2A] px-5 pb-12 pt-5">
            <View className="absolute -top-10 right-8 h-[150px] w-[150px] rounded-full bg-[#8ED10F] opacity-30" />
            <TouchableOpacity
              onPress={() =>
                router.canGoBack() ? router.back() : router.replace("/")
              }
              accessibilityLabel="Go back"
              className="mb-3 h-11 w-11 items-center justify-center rounded-full bg-white/20"
            >
              <Ionicons name="arrow-back" size={22} color="#FFFFFF" />
            </TouchableOpacity>

            {/* RukLK text logo */}
            <Text
              accessibilityLabel="RukLK"
              className="text-[36px] font-black leading-[44px] text-white"
              style={{
                textShadowColor: "#0A2414",
                textShadowOffset: { width: 0, height: 2 },
                textShadowRadius: 0,
              }}
            >
              Ruk<Text className="text-[#B4FF5C]">LK</Text>
            </Text>

            <Text className="mt-3 text-[26px] font-extrabold leading-9 text-white">
              Create your account
            </Text>
            <Text className="mt-1 max-w-[290px] text-[13px] text-[#E3F5D0]">
              Join RukLK in under a minute
            </Text>
          </View>

          {/* Form sheet */}
          <View className="-mt-7 flex-1 gap-4 overflow-hidden rounded-t-[28px] bg-[#F3F8EC] px-5 pb-10 pt-6">
            {/* Green hills at the bottom (hidden while keyboard is open) */}
            {!keyboardVisible && (
              <>
                <View className="pointer-events-none absolute -right-24 -bottom-24 h-[260px] w-[300px] rounded-full bg-[#5FAF3A]" />
                <View className="pointer-events-none absolute -left-28 -bottom-28 h-[280px] w-[360px] rounded-full bg-[#2E8B2E]" />
                <View className="pointer-events-none absolute left-16 -bottom-32 h-[240px] w-[360px] rounded-full bg-[#1E6B2E]" />
              </>
            )}

            <View className="gap-1.5">
              <Text className="text-[13px] font-semibold text-[#202820]">
                Full Name
              </Text>
              <TextInput
                value={fullName}
                onChangeText={setFullName}
                placeholder="e.g. Nimal Fernando"
                placeholderTextColor="#8A948C"
                autoCapitalize="words"
                className="h-14 rounded-2xl bg-white px-4 text-base text-[#202820] shadow-sm"
              />
            </View>

            <View className="gap-1.5">
              <Text className="text-[13px] font-semibold text-[#202820]">
                Email
              </Text>
              <TextInput
                value={email}
                onChangeText={setEmail}
                placeholder="e.g. nimal@example.com"
                placeholderTextColor="#8A948C"
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                className="h-14 rounded-2xl bg-white px-4 text-base text-[#202820] shadow-sm"
              />
            </View>

            <View className="gap-1.5">
              <Text className="text-[13px] font-semibold text-[#202820]">
                Password
              </Text>
              <TextInput
                value={password}
                onChangeText={setPassword}
                placeholder="••••••••"
                placeholderTextColor="#8A948C"
                secureTextEntry
                autoCapitalize="none"
                className="h-14 rounded-2xl bg-white px-4 text-base text-[#202820] shadow-sm"
              />
            </View>

            <View className="gap-1.5">
              <Text className="text-[13px] font-semibold text-[#202820]">
                Confirm Password
              </Text>
              <TextInput
                value={confirmPass}
                onChangeText={setConfirmPass}
                placeholder="••••••••"
                placeholderTextColor="#8A948C"
                secureTextEntry
                autoCapitalize="none"
                className="h-14 rounded-2xl bg-white px-4 text-base text-[#202820] shadow-sm"
              />
            </View>

            <TouchableOpacity
              onPress={handleSignup}
              disabled={loading}
              activeOpacity={0.8}
              className="mt-2 h-14 items-center justify-center rounded-2xl bg-[#1E6B2E]"
            >
              {loading ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <Text className="text-base font-extrabold text-white">
                  Sign up
                </Text>
              )}
            </TouchableOpacity>

            <View className="flex-row flex-wrap items-center justify-center gap-1.5">
              <Text className="text-[13px] text-black">
                Already have an account?
              </Text>
              <TouchableOpacity
                onPress={() => router.replace("/login")}
                className="min-h-[44px] justify-center"
              >
                <Text className="font-extrabold text-black">Sign in</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Screen>
  );
};

export default RegisterScreen;