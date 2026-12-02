import { useLoader } from "@/hooks/useLoader";
import useTranslation from "@/hooks/useTranslation";
import {
  getServicesByServiceCategory,
  ServiceCategory,
} from "@/services/category.service";
import { FullUser } from "@/services/user.service";
import { showError } from "@/utils/toast";
import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { ScrollView, Text, View } from "react-native";

import ProviderCard from "@/components/ProviderCard";

const SellingScreen = () => {
  const { t } = useTranslation();

  const [providers, setProviders] = useState<FullUser[]>([]);
  const [error, setError] = useState<unknown | null>(null);

  const { showLoader, hideLoader } = useLoader();

  const loadProviders = async () => {
    try {
      showLoader();
      setError(null);

      const res = await getServicesByServiceCategory(
        ServiceCategory.FRUIT_SELLERS
      );
      console.log(res)
      setProviders(res);
    } catch (error) {
      setError(error);
      const message =
        error instanceof Error ? error.message : "Something went wrong.";
      showError(message);
    } finally {
      hideLoader();
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadProviders();

    }, [])
  );

  if (error || providers.length === 0) {
    return (
      <View className="flex-1 items-center justify-center px-8">
        <View className="h-20 w-20 items-center justify-center rounded-full bg-white shadow-sm shadow-black/10">
          <Ionicons name="alert-circle-outline" size={40} color="#ef4444" />
        </View>
        <Text className="mt-4 text-center text-base font-semibold text-gray-800">
          {error instanceof Error ? error.message : t.somethingWrong}
        </Text>
      </View>
    );
  }

  return (
    <View className="flex-1">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerClassName="px-5 pt-2 pb-24"
      >
        {providers.map((pro: FullUser) => (
          <ProviderCard key={pro.uid} provider={pro} />
        ))}
      </ScrollView>
    </View>
  );
};



export default SellingScreen;