import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Switch,
  Text,
  TextInput,
  TextInputProps,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";

import { translation } from "@/constants/translation";
import { useAuth } from "@/hooks/useAuth";
import useTranslation from "@/hooks/useTranslation";
import { logoutUser } from "@/services/auth.service";
import {
  ServiceCategory,
  upgradeAsServiceProvider,
} from "@/services/category.service";
import { getCurrentUser, updateUserProfile } from "@/services/user.service";
import { showError, showSuccess } from "@/utils/toast";
import { useRouter } from "expo-router";
import { useLoader } from "@/hooks/useLoader";

type TKey = keyof typeof translation.en;

const CATEGORY_LABEL: Record<ServiceCategory, TKey> = {
  [ServiceCategory.TREE_CUTTER]: "treeCutting",
  [ServiceCategory.FRUIT_HARVESTERS]: "fruitHarvesting",
  [ServiceCategory.FRUIT_SELLERS]: "fruitMarketplace",
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^(?:\+94|0)?\d{9}$/;
const cleanPhone = (v: string) => v.replace(/[\s-]/g, "");

const Field = ({ label, ...props }: TextInputProps & { label: string }) => (
  <View className="mb-4">
    <Text className="mb-1.5 text-sm font-medium text-gray-700">{label}</Text>
    <TextInput
      className="rounded-xl border border-gray-300 bg-white px-4 py-3 text-base text-gray-900"
      placeholderTextColor="#9ca3af"
      {...props}
    />
  </View>
);

type ImageBoxProps = {
  label: string;
  hint: string;
  uri: string;
  heightClass: string;
  onPress: () => void;
};

const ImageBox = ({
  label,
  hint,
  uri,
  heightClass,
  onPress,
}: ImageBoxProps) => (
  <View className="mb-4">
    <Text className="mb-1.5 text-sm font-medium text-gray-700">{label}</Text>
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      className={`${heightClass} w-full items-center justify-center overflow-hidden rounded-xl border border-dashed border-gray-300 bg-gray-50`}
    >
      {uri ? (
        <Image source={{ uri }} className="h-full w-full" resizeMode="cover" />
      ) : (
        <>
          <Ionicons name="cloud-upload-outline" size={40} color="gray" />
          <Text className="mt-2 text-sm text-gray-500">{hint}</Text>
        </>
      )}
    </TouchableOpacity>
  </View>
);

const ProfileScreen = () => {
  const { t } = useTranslation();
  const { user } = useAuth();

  const [fullName, setFullName] = useState<string>(user?.displayName ?? "");
  const [email, setEmail] = useState<string>(user?.email ?? "");
  const [phoneNo, setPhoneNo] = useState<string>("");
  const [whatsAppNo, setWhatsAppNo] = useState<string>("");
  const [profilePic, setProfilePic] = useState<string>("");

  const [isProvider, setIsProvider] = useState<boolean>(false);
  const [alreadyProvider, setAlreadyProvider] = useState<boolean>(false);
  const [serviceCategory, setServiceCategory] =
    useState<ServiceCategory | null>(null);
  const [address, setAddress] = useState<string>("");
  const [serviceImage, setServiceImage] = useState<string>("");

  const [loading, setLoading] = useState<boolean>(false);
  const [loggingOut, setLoggingOut] = useState<boolean>(false);

  const { showLoader, hideLoader } = useLoader();

  const router = useRouter();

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

        setFullName(res.fullName ?? "");
        setEmail(res.email ?? "");
        setPhoneNo(res.phoneNo ?? "");
        setWhatsAppNo(res.whatsAppNo ?? "");

        setProfilePic(res.profilePic ?? "");

        if (res.serviceCategory) {
          setIsProvider(true);
          setAlreadyProvider(true);
          setServiceCategory(res.serviceCategory);
        }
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

  const pickImage = async (aspect: [number, number]) => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      showError(t.galleryPermission);
      return null;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect,
      quality: 0.8,
    });

    return result.canceled ? null : result.assets[0].uri;
  };

  const handlePickProfileImage = async () => {
    const uri = await pickImage([1, 1]);
    if (uri) setProfilePic(uri);
  };

  const handlePickServiceImage = async () => {
    const uri = await pickImage([4, 3]);
    if (uri) setServiceImage(uri);
  };

  const validate = (): string | null => {
    if (!fullName.trim() || !email.trim() || !phoneNo.trim() || !profilePic) {
      return t.fillAllFields;
    }
    if (!EMAIL_REGEX.test(email.trim())) return t.emailInvalid;
    if (!PHONE_REGEX.test(cleanPhone(phoneNo))) return t.phoneInvalid;
    if (whatsAppNo.trim() && !PHONE_REGEX.test(cleanPhone(whatsAppNo))) {
      return t.phoneInvalid;
    }
    if (
      isProvider &&
      !alreadyProvider &&
      (!serviceCategory || !address.trim() || !serviceImage)
    ) {
      return t.fillAllFields;
    }
    return null;
  };

  const handleSubmit = async () => {
    if (!user) {
      showError(t.somethingWrong);
      return;
    }

    const problem = validate();
    if (problem) {
      showError(problem);
      return;
    }

    setLoading(true);
    try {
      await updateUserProfile({
        uid: user.uid,
        fullName: fullName.trim(),
        email: email.trim(),
        phoneNo: cleanPhone(phoneNo),
        whatsAppNo: cleanPhone(whatsAppNo),
        profilePic,
      });

      if (isProvider && !alreadyProvider && serviceCategory) {
        await upgradeAsServiceProvider({
          serviceCategory,
          address: address.trim(),
          image: serviceImage,
        });

        setAlreadyProvider(true);
      }

      showSuccess(t.profileSaved);
    } catch (error) {
      showError(error instanceof Error ? error.message : t.somethingWrong);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await logoutUser();
      router.replace("/landing");
    } catch (error) {
      showError(error instanceof Error ? error.message : t.somethingWrong);
      setLoggingOut(false);
    }
  };

  return (
    <KeyboardAvoidingView
      className="flex-1 bg-[#E3F5D0]"
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerClassName="p-5 pb-32"
      >
        {/* ---------- Profile ---------- */}
        <Text className="mb-5 text-2xl font-bold text-gray-900">
          {t.profileSettings}
        </Text>

        <Field
          label={t.fullName}
          placeholder={t.namePlaceholder}
          value={fullName}
          onChangeText={setFullName}
        />

        <Field
          label={t.email}
          placeholder={t.emailPlaceholder}
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <Field
          label={t.phoneNo}
          placeholder={t.phonePlaceholder}
          value={phoneNo}
          onChangeText={setPhoneNo}
          keyboardType="phone-pad"
        />

        <Field
          label={t.whatsAppNo}
          placeholder={t.phonePlaceholder}
          value={whatsAppNo}
          onChangeText={setWhatsAppNo}
          keyboardType="phone-pad"
        />

        <ImageBox
          label={t.profilePicture}
          hint={t.selectImage}
          uri={profilePic}
          heightClass="h-44"
          onPress={handlePickProfileImage}
        />

        {/* ---------- Service provider ---------- */}
        {alreadyProvider && serviceCategory ? (
          <View className="mt-4 flex-row items-center rounded-2xl border border-green-700 bg-green-50 p-4">
            <Ionicons name="checkmark-circle" size={24} color="#15803d" />
            <Text className="ml-3 flex-1 text-base font-semibold text-gray-900">
              You are a {t[CATEGORY_LABEL[serviceCategory]]} service provider
            </Text>
          </View>
        ) : (
          <View className="mt-4 rounded-2xl border border-gray-200 bg-gray-50 p-4">
            <View className="flex-row items-center justify-between">
              <View className="mr-3 flex-1">
                <Text className="text-base font-semibold text-gray-900">
                  {t.joinAsProvider}
                </Text>
                <Text className="mt-0.5 text-sm text-gray-500">
                  {t.joinAsProviderSubtitle}
                </Text>
              </View>
              <View className="rounded-full border border-gray-400 p-0.5">
                <Switch
                  value={isProvider}
                  onValueChange={setIsProvider}
                  disabled={alreadyProvider}
                  trackColor={{ false: "#d1d5db", true: "#15803d" }}
                  thumbColor="#ffffff"
                  ios_backgroundColor="#d1d5db"
                />
              </View>
            </View>

            {isProvider && (
              <View className="mt-5">
                <Text className="mb-2 text-sm font-medium text-gray-700">
                  {t.serviceCategory}
                </Text>
                <View className="mb-4 flex-row flex-wrap">
                  {Object.values(ServiceCategory).map((cat) => {
                    const active = serviceCategory === cat;
                    return (
                      <TouchableOpacity
                        key={cat}
                        onPress={() => setServiceCategory(cat)}
                        className={`mb-2 mr-2 rounded-full border px-4 py-2 ${
                          active
                            ? "border-green-700 bg-green-700"
                            : "border-gray-300 bg-white"
                        }`}
                      >
                        <Text
                          className={`text-sm ${
                            active
                              ? "font-semibold text-white"
                              : "text-gray-700"
                          }`}
                        >
                          {t[CATEGORY_LABEL[cat]]}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>

                <Field
                  label={t.address}
                  placeholder={t.addressPlaceholder}
                  value={address}
                  onChangeText={setAddress}
                  multiline
                  numberOfLines={3}
                  textAlignVertical="top"
                  style={{ minHeight: 80 }}
                />

                <ImageBox
                  label={t.serviceImage}
                  hint={t.selectImage}
                  uri={serviceImage}
                  heightClass="h-40"
                  onPress={handlePickServiceImage}
                />
              </View>
            )}
          </View>
        )}

        {/* ---------- Submit ---------- */}
        <TouchableOpacity
          onPress={handleSubmit}
          disabled={loading || loggingOut}
          activeOpacity={0.85}
          className={`mt-6 items-center rounded-xl py-4 ${
            loading ? "bg-green-700/60" : "bg-green-700"
          }`}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text className="text-base font-semibold text-white">
              {t.saveChanges}
            </Text>
          )}
        </TouchableOpacity>

        {/* ---------- Logout ---------- */}
        <TouchableOpacity
          onPress={handleLogout}
          disabled={loading || loggingOut}
          activeOpacity={0.85}
          className="mt-3 flex-row items-center justify-center rounded-xl border border-red-500 bg-white py-4"
        >
          {loggingOut ? (
            <ActivityIndicator color="#ef4444" />
          ) : (
            <>
              <Ionicons name="log-out-outline" size={20} color="#ef4444" />
              <Text className="ml-2 text-base font-semibold text-red-500">
                {t.logout}
              </Text>
            </>
          )}
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default ProfileScreen;
