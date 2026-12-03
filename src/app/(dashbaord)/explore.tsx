import ProviderCard from "@/components/ProviderCard";
import { useLoader } from "@/hooks/useLoader";
import useTranslation from "@/hooks/useTranslation";
import {
    getServicesByLocation,
    getServicesByLocationAndCategory,
    ServiceCategory,
} from "@/services/category.service";
import { FullUser } from "@/services/user.service";
import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect, useLocalSearchParams } from "expo-router";
import { useCallback, useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";

type FilterKey = "ALL" | ServiceCategory;

const FILTERS: { key: FilterKey; label: string; icon: keyof typeof Ionicons.glyphMap }[] = [
    { key: "ALL", label: "All", icon: "apps-outline" },
    { key: ServiceCategory.TREE_CUTTER, label: "Tree Cutting", icon: "leaf-outline" },
    { key: ServiceCategory.FRUIT_HARVESTERS, label: "Coconut Harvesting", icon: "nutrition-outline" },
    { key: ServiceCategory.FRUIT_SELLERS, label: "Selling", icon: "storefront-outline" },
];

type FilterBarProps = {
    activeFilter: FilterKey;
    onChange: (key: FilterKey) => void;
};

const FilterBar = ({ activeFilter, onChange }: FilterBarProps) => {
    return (
        <View>
            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerClassName="px-5 py-3 gap-2"
            >
                {FILTERS.map((f) => {
                    const active = activeFilter === f.key;

                    return (
                        <Pressable
                            key={f.key}
                            onPress={() => onChange(f.key)}
                            className={
                                active
                                    ? "flex-row items-center px-4 py-2.5 rounded-full border bg-green-800 border-green-800"
                                    : "flex-row items-center px-4 py-2.5 rounded-full border bg-white border-green-800/10"
                            }
                            style={{
                                shadowColor: "#000",
                                shadowOpacity: active ? 0.15 : 0.05,
                                shadowRadius: 6,
                                shadowOffset: { width: 0, height: 2 },
                                elevation: active ? 3 : 1,
                            }}
                        >
                            <Ionicons
                                name={f.icon}
                                size={16}
                                color={active ? "#FFFFFF" : "#166534"}
                            />

                            <Text
                                className={
                                    active
                                        ? "ml-2 text-sm font-semibold text-white"
                                        : "ml-2 text-sm font-semibold text-green-900"
                                }
                            >
                                {f.label}
                            </Text>
                        </Pressable>
                    );
                })}
            </ScrollView>
        </View>
    );
};

const ExploreScreen = () => {

    const [providers, setProviders] = useState<FullUser[]>([]);
    const [error, setError] = useState<unknown | null>(null);
    const [activeFilter, setActiveFilter] = useState<FilterKey>("ALL");

    const { showLoader, hideLoader } = useLoader();
    const { t } = useTranslation();

    const { locationTxt = "colombo" } = useLocalSearchParams<{
        locationTxt?: string;
    }>();

    useFocusEffect(
        useCallback(() => {

            let isActive = true;

            const fetchProviders = async () => {
                try {
                    showLoader();
                    setError(null);

                    let res;

                    if (activeFilter === "ALL") {
                        res = await getServicesByLocation(
                            locationTxt || "colombo"
                        );
                    } else {
                        res = await getServicesByLocationAndCategory(
                            locationTxt || "colombo",
                            activeFilter
                        );
                    }

                    if (isActive) {
                        setProviders(res);
                    }

                } catch (error) {
                    console.error(error);

                    if (isActive) {
                        setError(error);
                    }

                } finally {
                    hideLoader();
                }
            };

            fetchProviders();

            return () => {
                isActive = false;
            };

        }, [locationTxt, activeFilter])
    );

    if (error) {
        return (
            <View className="flex-1 items-center justify-center bg-[#F8FCF5] px-8">

                <View className="h-20 w-20 items-center justify-center rounded-full bg-red-50">
                    <Ionicons
                        name="alert-circle-outline"
                        size={42}
                        color="#DC2626"
                    />
                </View>

                <Text className="mt-5 text-center text-xl font-bold text-gray-800">
                    Something Went Wrong
                </Text>

                <Text className="mt-2 text-center text-sm leading-6 text-gray-500">
                    {error instanceof Error
                        ? error.message
                        : t.somethingWrong}
                </Text>

                <View className="mt-5 rounded-xl border border-red-100 bg-red-50 px-4 py-3">
                    <View className="flex-row items-center">
                        <Ionicons
                            name="information-circle-outline"
                            size={17}
                            color="#DC2626"
                        />

                        <Text className="ml-2 text-xs font-medium text-red-700">
                            Please try again later.
                        </Text>
                    </View>
                </View>

            </View>
        );
    }

    if (providers.length === 0) {
        return (
            <View className="flex-1 bg-[#F8FCF5]">

                <FilterBar
                    activeFilter={activeFilter}
                    onChange={setActiveFilter}
                />

                <View className="flex-1 items-center justify-center px-8">
                    <View className="h-20 w-20 items-center justify-center rounded-full bg-[#E3F5D0]">
                        <Ionicons
                            name="search-outline"
                            size={38}
                            color="#1E6B2E"
                        />
                    </View>

                    <Text className="mt-5 text-center text-lg font-bold text-gray-800">
                        No Service Providers Found
                    </Text>

                    <Text className="mt-2 text-center text-sm leading-6 text-gray-500">
                        We couldn't find any service providers in this location.
                        Try searching for another location.
                    </Text>

                    <View className="mt-5 flex-row items-center rounded-full bg-[#E3F5D0] px-4 py-3">
                        <Ionicons
                            name="search"
                            size={16}
                            color="#1E6B2E"
                        />

                        <Text className="ml-2 text-sm font-semibold text-[#1E6B2E]">
                            Explore services using the search above
                        </Text>
                    </View>
                </View>

            </View>
        );
    }

    return (
        <View className="flex-1 bg-[#E3F5D0]">

            <FilterBar
                activeFilter={activeFilter}
                onChange={setActiveFilter}
            />

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerClassName="px-5 pt-2 pb-24"
            >
                {providers.map((pro: FullUser) => (
                    <ProviderCard
                        key={pro.uid}
                        provider={pro}
                    />
                ))}
            </ScrollView>

        </View>
    );
};


export default ExploreScreen;