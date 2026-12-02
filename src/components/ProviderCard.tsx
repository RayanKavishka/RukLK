import { Image, Linking, Text, TouchableOpacity, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { translation } from "@/constants/translation";
import useTranslation from "@/hooks/useTranslation";
import { ServiceCategory } from "@/services/category.service";
import { FullUser } from "@/services/user.service";
import { showError } from "@/utils/toast";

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

const toWhatsAppNumber = (value: string) => {
  const digits = value.replace(/\D/g, "");
  if (digits.startsWith("94")) return digits;
  if (digits.startsWith("0")) return `94${digits.slice(1)}`;
  return `94${digits}`;
};

const InfoRow = ({ icon, text }: { icon: IconName; text: string }) => (
  <View className="mt-2 flex-row items-center">
    <View className="h-7 w-7 items-center justify-center rounded-lg bg-green-50">
      <Ionicons name={icon} size={15} color="#15803d" />
    </View>
    <Text className="ml-2.5 flex-1 text-sm text-gray-600" numberOfLines={2}>
      {text}
    </Text>
  </View>
);

const formatCategory = (category: string) =>
  category
    .toLowerCase()
    .split("_")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");

const ProviderCard = ({ provider }: { provider: FullUser }) => {
  const { t } = useTranslation();

  const category = provider.serviceCategory;

  const serviceImage = provider.serviceImgUrl;

  const openWhatsApp = async (provider: any) => {
    const message = `Hi ${provider.fullName}, I saw your ${formatCategory(provider.serviceCategory)} service on RukLK. Are you available to help me?`;

    const url = `https://wa.me/${toWhatsAppNumber(provider.whatsAppNo)}?text=${encodeURIComponent(message)}`;

    try {
      await Linking.openURL(url);
      
    } catch (error) {
      showError("Could not open WhatsApp.");
    }
  };

  return (
    <View className="mb-5 rounded-3xl bg-white shadow-md shadow-black/10">
      <View className="h-44 w-full overflow-hidden rounded-t-3xl bg-green-100">
        {serviceImage ? (
          <Image
            source={{ uri: serviceImage }}
            className="h-full w-full"
            resizeMode="cover"
          />
        ) : (
          <View className="h-full w-full items-center justify-center">
            <Ionicons name="image-outline" size={44} color="#86efac" />
          </View>
        )}

        {category ? (
          <View className="absolute left-3 top-3 flex-row items-center rounded-full bg-white/90 px-3 py-1.5">
            <Ionicons
              name={CATEGORY_ICON[category]}
              size={14}
              color="#15803d"
            />
            <Text className="ml-1.5 text-xs font-bold text-green-800">
              {t[CATEGORY_LABEL[category]]}
            </Text>
          </View>
        ) : null}
      </View>

      <View className="px-4 pb-4">
        <View className="mt-4">
          <Text
            className="text-lg font-extrabold text-gray-900"
            numberOfLines={1}
          >
            {provider.fullName}
          </Text>
          <Text className="text-sm text-gray-500" numberOfLines={1}>
            {provider.email}
          </Text>
        </View>

        <View className="mt-3">
          {provider.address ? (
            <InfoRow icon="location-outline" text={provider.address} />
          ) : null}
          {provider.phoneNo ? (
            <InfoRow icon="call-outline" text={provider.phoneNo} />
          ) : null}
        </View>

        {provider.phoneNo || provider.whatsAppNo ? (
          <View className="mt-4 flex-row">
            {provider.phoneNo ? (
              <TouchableOpacity
                activeOpacity={0.85}
                onPress={() => Linking.openURL(`tel:${provider.phoneNo}`)}
                className="mr-2 flex-1 flex-row items-center justify-center rounded-2xl bg-green-700 py-3 shadow-sm shadow-green-900/30"
              >
                <Ionicons name="call" size={18} color="#ffffff" />
                <Text className="ml-2 text-sm font-bold text-white">
                  {t.phoneNo}
                </Text>
              </TouchableOpacity>
            ) : null}

            {provider.whatsAppNo ? (
              <TouchableOpacity
                activeOpacity={0.85}
                onPress={() => openWhatsApp(provider)}
                className="flex-1 flex-row items-center justify-center rounded-2xl border border-green-700 bg-green-50 py-3"
              >
                <Ionicons name="logo-whatsapp" size={18} color="#15803d" />
                <Text className="ml-2 text-sm font-bold text-green-800">
                  {t.whatsAppNo}
                </Text>
              </TouchableOpacity>
            ) : null}
          </View>
        ) : null}
      </View>
    </View>
  );
};

export default ProviderCard;