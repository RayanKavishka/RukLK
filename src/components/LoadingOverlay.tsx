import { View, Text } from "react-native";
import { Leaf } from "lucide-react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withSequence,
  withTiming,
  withDelay,
} from "react-native-reanimated";
import { useEffect } from "react";

const Dot = ({ delay }: { delay: number }) => {
  const translateY = useSharedValue(0);

  useEffect(() => {
    translateY.value = withDelay(
      delay,
      withRepeat(
        withSequence(
          withTiming(-7, { duration: 250 }),
          withTiming(0, { duration: 250 })
        ),
        -1,
        false
      )
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
  }));

  return (
    <Animated.View
      style={animatedStyle}
      className="w-2 h-2 rounded-full bg-green-600"
    />
  );
};

const LoadingOverlay = () => {
  return (
    <View className="absolute inset-0 z-50 bg-black/35 justify-center items-center">

      <View className="bg-white px-7 py-5 rounded-3xl items-center shadow-2xl">

        {/* Branding */}
        <View className="flex-row items-center gap-2 mb-4">
          <View className="w-8 h-8 rounded-full bg-green-50 items-center justify-center">
            <Leaf size={17} color="#15803D" />
          </View>

          <Text className="text-lg font-bold text-green-900 tracking-wide">
            RukLK
          </Text>
        </View>

        {/* Animated dots */}
        <View className="flex-row items-center gap-2 h-5">
          <Dot delay={0} />
          <Dot delay={150} />
          <Dot delay={300} />
        </View>

        {/* Loading text */}
        <Text className="text-gray-400 text-xs mt-3 font-medium">
          Please wait
        </Text>

      </View>
    </View>
  );
};

export default LoadingOverlay;
