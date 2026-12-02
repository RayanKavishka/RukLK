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
type IconName = keyof typeof Ionicons.glyphMap;

const CATEGORY_LABEL: Record<ServiceCategory, TKey> = {
  [ServiceCategory.TREE_CUTTER]: "treeCutting",
  [ServiceCategory.FRUIT_HARVESTERS]: "fruitHarvesting",
  [ServiceCategory.FRUIT_SELLERS]: "fruitMarketplace",
};

const CATEGORY_ICON: Record<ServiceCategory, IconName> = {
  [ServiceCategory.TREE_CUTTER]: "leaf-outline",
  [ServiceCategory.FRUIT_HARVESTERS]: "basket-outline",
  [ServiceCategory.FRUIT_SELLERS]: "storefront-outline",
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^(?:\+94|0)?\d{9}$/;
const cleanPhone = (v: string) => v.replace(/[\s-]/g, "");

const Field = ({
  label,
  icon,
  multiline,
  ...props
}: TextInputProps & { label: string; icon?: IconName }) => (
  <View className="mb-4">
    <Text className="mb-1.5 ml-1 text-xs font-semibold uppercase tracking-wide text-gray-500">
      {label}
    </Text>
    <View
      className={`flex-row rounded-2xl border border-gray-200 bg-gray-50 px-4 ${
        multiline ? "items-start py-3" : "items-center"
      }`}
    >
      {icon && (
        <Ionicons
          name={icon}
          size={20}
          color="#15803d"
          style={{ marginTop: multiline ? 2 : 0 }}
        />
      )}
      <TextInput
        className={`flex-1 text-base text-gray-900 ${icon ? "ml-3" : ""} ${
          multiline ? "" : "py-3.5"
        }`}
        placeholderTextColor="#9ca3af"
        multiline={multiline}
        {...props}
      />
    </View>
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
  <View className="mb-2">
    <Text className="mb-1.5 ml-1 text-xs font-semibold uppercase tracking-wide text-gray-500">
      {label}
    </Text>
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      className={`${heightClass} w-full items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed border-green-700/40 bg-green-50`}
    >
      {uri ? (
        <>
          <Image
            source={{ uri }}
            className="h-full w-full"
            resizeMode="cover"
          />
          <View className="absolute bottom-3 right-3 h-9 w-9 items-center justify-center rounded-full bg-white shadow-sm shadow-black/20">
            <Ionicons name="create-outline" size={18} color="#15803d" />
          </View>
        </>
      ) : (
        <>
          <View className="h-14 w-14 items-center justify-center rounded-full bg-green-100">
            <Ionicons name="cloud-upload-outline" size={28} color="#15803d" />
          </View>
          <Text className="mt-2 text-sm font-medium text-green-800">
            {hint}
          </Text>
        </>
      )}
    </TouchableOpacity>
  </View>
);

const SectionCard = ({
  title,
  icon,
  children,
}: {
  title: string;
  icon: IconName;
  children: React.ReactNode;
}) => (
  <View className="mb-5 rounded-3xl bg-white p-5 shadow-sm shadow-black/10">
    <View className="mb-4 flex-row items-center">
      <View className="h-9 w-9 items-center justify-center rounded-xl bg-green-100">
        <Ionicons name={icon} size={18} color="#15803d" />
      </View>
      <Text className="ml-3 text-lg font-bold text-gray-900">{title}</Text>
    </View>
    {children}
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
        showsVerticalScrollIndicator={false}
        contentContainerClassName="p-5 pb-32"
      >
        <View className="mb-6 items-center">
          <Text className="mb-5 self-start text-3xl font-extrabold text-gray-900">
            {t.profileSettings}
          </Text>

          <TouchableOpacity
            activeOpacity={0.85}
            onPress={handlePickProfileImage}
            className="h-36 w-36 items-center justify-center rounded-full border-4 border-white bg-green-50 shadow-md shadow-black/20"
          >
            {profilePic ? (
              <Image
                source={{ uri: profilePic }}
                className="h-full w-full rounded-full"
                resizeMode="cover"
              />
            ) : (
              <Ionicons name="person" size={64} color="#86efac" />
            )}
            <View className="absolute bottom-0 right-0 h-11 w-11 items-center justify-center rounded-full border-2 border-white bg-green-700">
              <Ionicons name="camera" size={20} color="#ffffff" />
            </View>
          </TouchableOpacity>

          <Text className="mt-3 text-sm font-medium text-gray-600">
            {profilePic ? t.profilePicture : t.selectImage}
          </Text>
        </View>

        <SectionCard title={t.profile} icon="person-outline">
          <Field
            label={t.fullName}
            icon="person-outline"
            placeholder={t.namePlaceholder}
            value={fullName}
            onChangeText={setFullName}
          />

          <Field
            label={t.email}
            icon="mail-outline"
            placeholder={t.emailPlaceholder}
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <Field
            label={t.phoneNo}
            icon="call-outline"
            placeholder={t.phonePlaceholder}
            value={phoneNo}
            onChangeText={setPhoneNo}
            keyboardType="phone-pad"
          />

          <Field
            label={t.whatsAppNo}
            icon="logo-whatsapp"
            placeholder={t.phonePlaceholder}
            value={whatsAppNo}
            onChangeText={setWhatsAppNo}
            keyboardType="phone-pad"
          />
        </SectionCard>

        {alreadyProvider && serviceCategory ? (
          <View className="mb-5 flex-row items-center rounded-3xl border border-green-700/30 bg-green-100 p-5 shadow-sm shadow-black/5">
            <View className="h-12 w-12 items-center justify-center rounded-2xl bg-green-700">
              <Ionicons
                name={CATEGORY_ICON[serviceCategory]}
                size={24}
                color="#ffffff"
              />
            </View>
            <Text className="ml-4 flex-1 text-base font-semibold text-gray-900">
              You are a {t[CATEGORY_LABEL[serviceCategory]]} service provider
            </Text>
            <Ionicons name="checkmark-circle" size={28} color="#15803d" />
          </View>
        ) : (
          <View className="mb-5 rounded-3xl bg-white p-5 shadow-sm shadow-black/10">
            <View className="flex-row items-center justify-between">
              <View className="mr-3 flex-1 flex-row items-center">
                <View className="h-11 w-11 items-center justify-center rounded-2xl bg-green-100">
                  <Ionicons name="briefcase-outline" size={22} color="#15803d" />
                </View>
                <View className="ml-3 flex-1">
                  <Text className="text-base font-bold text-gray-900">
                    {t.joinAsProvider}
                  </Text>
                  <Text className="mt-0.5 text-sm text-gray-500">
                    {t.joinAsProviderSubtitle}
                  </Text>
                </View>
              </View>
              <Switch
                value={isProvider}
                onValueChange={setIsProvider}
                disabled={alreadyProvider}
                trackColor={{ false: "#d1d5db", true: "#15803d" }}
                thumbColor="#ffffff"
                ios_backgroundColor="#d1d5db"
              />
            </View>

            {isProvider && (
              <View className="mt-5 border-t border-gray-100 pt-5">
                <Text className="mb-2 ml-1 text-xs font-semibold uppercase tracking-wide text-gray-500">
                  {t.serviceCategory}
                </Text>
                <View className="mb-4 flex-row flex-wrap">
                  {Object.values(ServiceCategory).map((cat) => {
                    const active = serviceCategory === cat;
                    return (
                      <TouchableOpacity
                        key={cat}
                        activeOpacity={0.85}
                        onPress={() => setServiceCategory(cat)}
                        className={`mb-2 mr-2 flex-row items-center rounded-full border px-4 py-2.5 ${
                          active
                            ? "border-green-700 bg-green-700"
                            : "border-gray-200 bg-gray-50"
                        }`}
                      >
                        <Ionicons
                          name={CATEGORY_ICON[cat]}
                          size={16}
                          color={active ? "#ffffff" : "#15803d"}
                        />
                        <Text
                          className={`ml-2 text-sm ${
                            active
                              ? "font-semibold text-white"
                              : "font-medium text-gray-700"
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
                  icon="location-outline"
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
                  heightClass="h-44"
                  onPress={handlePickServiceImage}
                />
              </View>
            )}
          </View>
        )}

        <TouchableOpacity
          onPress={handleSubmit}
          disabled={loading || loggingOut}
          activeOpacity={0.85}
          className={`mt-2 flex-row items-center justify-center rounded-2xl py-4 shadow-md shadow-green-900/30 ${
            loading ? "bg-green-700/60" : "bg-green-700"
          }`}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <>
              <Ionicons name="save-outline" size={20} color="#ffffff" />
              <Text className="ml-2 text-base font-bold text-white">
                {t.saveChanges}
              </Text>
            </>
          )}
        </TouchableOpacity>

        <TouchableOpacity
          onPress={handleLogout}
          disabled={loading || loggingOut}
          activeOpacity={0.85}
          className="mt-3 flex-row items-center justify-center rounded-2xl border border-red-200 bg-white py-4 shadow-sm shadow-black/5"
        >
          {loggingOut ? (
            <ActivityIndicator color="#ef4444" />
          ) : (
            <>
              <Ionicons name="log-out-outline" size={20} color="#ef4444" />
              <Text className="ml-2 text-base font-bold text-red-500">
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