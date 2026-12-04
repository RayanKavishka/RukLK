import Screen from "@/components/Screen";
import { useRouter } from "expo-router";
import { useEffect, useRef, type ReactNode } from "react";
import {
  AccessibilityInfo,
  Animated,
  Easing,
  StyleProp,
  StyleSheet,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
  ViewStyle,
} from "react-native";
import Svg, { Circle, Ellipse, G, Line, Path, Rect } from "react-native-svg";


const useLoopAnimation = (
  build: (v: Animated.Value) => Animated.CompositeAnimation
) => {
  const v = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    let active = true;
    let loop: Animated.CompositeAnimation | undefined;

    AccessibilityInfo.isReduceMotionEnabled().then((reduce) => {
      if (reduce || !active) return;
      loop = Animated.loop(build(v));
      loop.start();
    });

    return () => {
      active = false;
      loop?.stop();
    };

  }, [v]);

  return v;
};


const pingPong = (duration: number) => (v: Animated.Value) =>
  Animated.sequence([
    Animated.timing(v, {
      toValue: 1,
      duration,
      easing: Easing.inOut(Easing.sin),
      useNativeDriver: true,
    }),
    Animated.timing(v, {
      toValue: 0,
      duration,
      easing: Easing.inOut(Easing.sin),
      useNativeDriver: true,
    }),
  ]);


const linearRepeat = (duration: number) => (v: Animated.Value) =>
  Animated.timing(v, {
    toValue: 1,
    duration,
    easing: Easing.linear,
    useNativeDriver: true,
  });


const coconutDrop = (v: Animated.Value) =>
  Animated.sequence([
    Animated.timing(v, {
      toValue: 1,
      duration: 1100,
      easing: Easing.in(Easing.quad),
      useNativeDriver: true,
    }),
    Animated.delay(1600),
    Animated.timing(v, { toValue: 0, duration: 0, useNativeDriver: true }),
  ]);

const useFadeUp = (delay: number) => {
  const v = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(v, {
      toValue: 1,
      duration: 500,
      delay,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();
  }, [v, delay]);

  return {
    opacity: v,
    transform: [
      { translateY: v.interpolate({ inputRange: [0, 1], outputRange: [14, 0] }) },
    ],
  };
};



const VIEW_W = 360;
const VIEW_H = 300;
const fill = StyleSheet.absoluteFill;

const Layer = ({
  style,
  children,
}: {
  style?: Animated.WithAnimatedValue<StyleProp<ViewStyle>>;
  children: ReactNode;
}) => (
  <Animated.View pointerEvents="none" style={[fill, style]}>
    <Svg width="100%" height="100%" viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}>
      {children}
    </Svg>
  </Animated.View>
);

// one palm frond, pointing right and arching up
const FROND = "M0 0 C20 -30 55 -32 80 -2 C55 -14 25 -12 0 0 Z";
const FRONDS = [
  { r: -50, c: "#1F7A3F" },
  { r: -15, c: "#2E9B4F" },
  { r: 20, c: "#1F7A3F" },
];

const Scene = () => {
  const { width } = useWindowDimensions();
  const s = width / VIEW_W;
  const height = (width * VIEW_H) / VIEW_W;

  // entrance
  const enter = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.timing(enter, {
      toValue: 1,
      duration: 700,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();
  }, [enter]);

  // loops
  const cloudA = useLoopAnimation(pingPong(5200));
  const cloudB = useLoopAnimation(pingPong(6800));
  const sunPulse = useLoopAnimation(pingPong(2200));
  const palmSway = useLoopAnimation(pingPong(2800));
  const crownSway = useLoopAnimation(pingPong(1900));
  const treeSway = useLoopAnimation(pingPong(3300));
  const coconut = useLoopAnimation(coconutDrop);
  const sawShake = useLoopAnimation(pingPong(60));
  const dust = useLoopAnimation(linearRepeat(900));

  // rotate / scale around a point given in illustration coordinates
  const about = (px: number, py: number) => {
    const ox = (px - VIEW_W / 2) * s;
    const oy = (py - VIEW_H / 2) * s;
    return { ox, oy };
  };

  const sun = about(285, 62);
  const palm = about(84, 258);
  const crown = about(112, 128);
  const tree = about(266, 262);

  return (
    <Animated.View
      style={{
        width,
        height,
        opacity: enter,
        transform: [
          {
            scale: enter.interpolate({
              inputRange: [0, 1],
              outputRange: [0.94, 1],
            }),
          },
        ],
      }}
    >
      {/* Sun */}
      <Layer
        style={{
          transform: [
            { translateX: sun.ox },
            { translateY: sun.oy },
            {
              scale: sunPulse.interpolate({
                inputRange: [0, 1],
                outputRange: [1, 1.12],
              }),
            },
            { translateX: -sun.ox },
            { translateY: -sun.oy },
          ],
        }}
      >
        <Circle cx={285} cy={62} r={46} fill="#FFF6D6" opacity={0.45} />
        <Circle cx={285} cy={62} r={30} fill="#FFE9A8" />
      </Layer>

      {/* Clouds */}
      <Layer
        style={{
          transform: [
            {
              translateX: cloudA.interpolate({
                inputRange: [0, 1],
                outputRange: [-10 * s, 16 * s],
              }),
            },
          ],
        }}
      >
        <G fill="#FFFFFF" opacity={0.92}>
          <Ellipse cx={60} cy={58} rx={30} ry={10} />
          <Circle cx={50} cy={50} r={12} />
          <Circle cx={68} cy={46} r={15} />
          <Circle cx={84} cy={54} r={10} />
        </G>
      </Layer>
      <Layer
        style={{
          transform: [
            {
              translateX: cloudB.interpolate({
                inputRange: [0, 1],
                outputRange: [12 * s, -12 * s],
              }),
            },
          ],
        }}
      >
        <G fill="#FFFFFF" opacity={0.8}>
          <Ellipse cx={200} cy={34} rx={22} ry={7} />
          <Circle cx={192} cy={28} r={9} />
          <Circle cx={207} cy={24} r={11} />
          <Circle cx={219} cy={31} r={7} />
        </G>
      </Layer>

      {/* Hills, basket and log pile (static) */}
      <Layer>
        <Path
          d="M0 215 Q90 170 190 205 T360 195 L360 300 L0 300 Z"
          fill="#4DAF68"
        />
        <Path
          d="M0 250 Q120 220 220 245 T360 235 L360 300 L0 300 Z"
          fill="#2E8B4A"
        />

        {/* coconut basket */}
        <Circle cx={131} cy={248} r={6} fill="#6B4423" />
        <Circle cx={143} cy={246} r={6} fill="#7A4F2A" />
        <Circle cx={151} cy={249} r={6} fill="#6B4423" />
        <Rect x={124} y={250} width={32} height={15} rx={4} fill="#C98B4B" />
        <Line x1={124} y1={256} x2={156} y2={256} stroke="#A56E35" strokeWidth={1.5} />

        {/* log pile */}
        <Rect x={296} y={248} width={36} height={13} rx={3} fill="#A9744A" />
        <Circle cx={332} cy={254.5} r={6.5} fill="#E2B98A" />
        <Circle cx={332} cy={254.5} r={3} fill="none" stroke="#B98A5E" strokeWidth={1.2} />
        <Rect x={304} y={236} width={28} height={12} rx={3} fill="#9A6B43" />
        <Circle cx={332} cy={242} r={6} fill="#E2B98A" />
        <Circle cx={332} cy={242} r={2.8} fill="none" stroke="#B98A5E" strokeWidth={1.2} />
      </Layer>

      {/* Leafy tree (right) */}
      <Animated.View
        pointerEvents="none"
        style={[
          fill,
          {
            transform: [
              { translateX: tree.ox },
              { translateY: tree.oy },
              {
                rotate: treeSway.interpolate({
                  inputRange: [0, 1],
                  outputRange: ["-1deg", "1deg"],
                }),
              },
              { translateX: -tree.ox },
              { translateY: -tree.oy },
            ],
          },
        ]}
      >
        <Layer>
          <Rect x={259} y={180} width={14} height={82} rx={4} fill="#8B5E3C" />
          <Circle cx={236} cy={172} r={30} fill="#3AA03A" />
          <Circle cx={298} cy={170} r={30} fill="#3AA03A" />
          <Circle cx={266} cy={148} r={42} fill="#2E8B2E" />
          <Circle cx={266} cy={118} r={26} fill="#4CB84C" />
          <Circle cx={250} cy={140} r={10} fill="#8ED10F" opacity={0.55} />
          <Circle cx={284} cy={128} r={8} fill="#8ED10F" opacity={0.5} />
        </Layer>
      </Animated.View>

      {/* Coconut palm + harvester (sway from the base) */}
      <Animated.View
        pointerEvents="none"
        style={[
          fill,
          {
            transform: [
              { translateX: palm.ox },
              { translateY: palm.oy },
              {
                rotate: palmSway.interpolate({
                  inputRange: [0, 1],
                  outputRange: ["-1.4deg", "1.4deg"],
                }),
              },
              { translateX: -palm.ox },
              { translateY: -palm.oy },
            ],
          },
        ]}
      >
        <Layer>
          {/* trunk */}
          <Path
            d="M84 260 Q100 190 112 128"
            stroke="#9A6B43"
            strokeWidth={12}
            strokeLinecap="round"
            fill="none"
          />
          <Path
            d="M84 260 Q100 190 112 128"
            stroke="#7A5232"
            strokeWidth={12}
            strokeDasharray="2 9"
            fill="none"
          />

          {/* harvester climbing with a rope */}
          <Ellipse cx={98} cy={198} rx={9} ry={3} stroke="#E8D9B0" strokeWidth={2} fill="none" />
          <Path d="M105 199 Q108 203 110 206" stroke="#E8D9B0" strokeWidth={2} fill="none" />
          <Line x1={109} y1={206} x2={100} y2={223} stroke="#2B3A55" strokeWidth={6} strokeLinecap="round" />
          <Line x1={115} y1={206} x2={103} y2={212} stroke="#2B3A55" strokeWidth={6} strokeLinecap="round" />
          <Line x1={107} y1={190} x2={100} y2={186} stroke="#F2B98A" strokeWidth={5} strokeLinecap="round" />
          <Rect x={104} y={182} width={16} height={25} rx={6} fill="#F4B63F" />
          <Line x1={118} y1={188} x2={128} y2={178} stroke="#F2B98A" strokeWidth={5} strokeLinecap="round" />
          <Line x1={128} y1={178} x2={138} y2={166} stroke="#C9D3DA" strokeWidth={3} strokeLinecap="round" />
          <Circle cx={113} cy={175} r={7} fill="#F2B98A" />
          <Path d="M105 173 A8 8 0 0 1 121 173 Z" fill="#E85D3A" />
        </Layer>

        {/* crown sways a little more than the trunk */}
        <Layer
          style={{
            transform: [
              { translateX: crown.ox },
              { translateY: crown.oy },
              {
                rotate: crownSway.interpolate({
                  inputRange: [0, 1],
                  outputRange: ["-2.5deg", "2.5deg"],
                }),
              },
              { translateX: -crown.ox },
              { translateY: -crown.oy },
            ],
          }}
        >
          <G transform="translate(112 128) rotate(-90)">
            <Path d={FROND} fill="#2E9B4F" />
          </G>
          {FRONDS.map((f) => (
            <G key={`r${f.r}`} transform={`translate(112 128) rotate(${f.r})`}>
              <Path d={FROND} fill={f.c} />
            </G>
          ))}
          {FRONDS.map((f) => (
            <G key={`l${f.r}`} transform={`translate(112 128) scale(-1 1) rotate(${f.r})`}>
              <Path d={FROND} fill={f.c} />
            </G>
          ))}
          <Circle cx={106} cy={134} r={6} fill="#6B4423" />
          <Circle cx={118} cy={136} r={6} fill="#7A4F2A" />
          <Circle cx={112} cy={142} r={6} fill="#6B4423" />
        </Layer>
      </Animated.View>

      {/* Falling coconut */}
      <Layer
        style={{
          opacity: coconut.interpolate({
            inputRange: [0, 0.05, 0.9, 1],
            outputRange: [0, 1, 1, 0],
          }),
          transform: [
            { translateX: 118 * s - (VIEW_W / 2) * s },
            { translateY: 140 * s - (VIEW_H / 2) * s },
            {
              translateX: coconut.interpolate({
                inputRange: [0, 1],
                outputRange: [0, 22 * s],
              }),
            },
            {
              translateY: coconut.interpolate({
                inputRange: [0, 1],
                outputRange: [0, 106 * s],
              }),
            },
            {
              rotate: coconut.interpolate({
                inputRange: [0, 1],
                outputRange: ["0deg", "300deg"],
              }),
            },
          ],
        }}
      >
        {/* drawn at the layer centre so the translate above puts it at the crown */}
        <Circle cx={180} cy={150} r={6} fill="#6B4423" />
        <Path d="M176 148 Q180 144 184 148" stroke="#A9744A" strokeWidth={1.5} fill="none" />
      </Layer>

      {/* Tree cutter (left of the tree) */}
      <Layer>
        <Line x1={218} y1={242} x2={215} y2={262} stroke="#2B3A55" strokeWidth={7} strokeLinecap="round" />
        <Line x1={227} y1={242} x2={231} y2={262} stroke="#2B3A55" strokeWidth={7} strokeLinecap="round" />
        <Rect x={209} y={260} width={12} height={5} rx={2} fill="#3B2A20" />
        <Rect x={227} y={260} width={13} height={5} rx={2} fill="#3B2A20" />
        <Rect x={212} y={214} width={22} height={30} rx={8} fill="#F28C28" />
        <Rect x={212} y={227} width={22} height={4} fill="#FFF3C4" />
        <Circle cx={223} cy={205} r={8} fill="#F2B98A" />
        <Path d="M214 203 A9 9 0 0 1 232 203 Z" fill="#FFD23F" />
        <Rect x={212} y={202} width={22} height={3} rx={1.5} fill="#E8B800" />
      </Layer>

      {/* Chainsaw (shakes while cutting) */}
      <Layer
        style={{
          transform: [
            {
              translateX: sawShake.interpolate({
                inputRange: [0, 1],
                outputRange: [0, 1.2 * s],
              }),
            },
          ],
        }}
      >
        <Line x1={232} y1={222} x2={246} y2={230} stroke="#F2B98A" strokeWidth={5} strokeLinecap="round" />
        <Rect x={240} y={226} width={6} height={8} rx={2} fill="#333333" />
        <Rect x={244} y={225} width={22} height={11} rx={3} fill="#E5472F" />
        <Rect x={264} y={228} width={14} height={4} rx={2} fill="#C9D3DA" />
      </Layer>

      {/* Sawdust */}
      <Layer
        style={{
          opacity: dust.interpolate({
            inputRange: [0, 0.2, 0.8, 1],
            outputRange: [0, 1, 1, 0],
          }),
          transform: [
            {
              translateY: dust.interpolate({
                inputRange: [0, 1],
                outputRange: [0, -16 * s],
              }),
            },
            {
              translateX: dust.interpolate({
                inputRange: [0, 1],
                outputRange: [0, -8 * s],
              }),
            },
          ],
        }}
      >
        <Circle cx={266} cy={238} r={2} fill="#E9C98F" />
        <Circle cx={272} cy={241} r={1.6} fill="#E9C98F" />
        <Circle cx={262} cy={242} r={1.4} fill="#F4DDB0" />
      </Layer>
    </Animated.View>
  );
};

/* -------------------------------------------------------------------------- */
/* Screen                                                                     */
/* -------------------------------------------------------------------------- */

const LandingScreen = () => {
  const router = useRouter();

  const cardSlide = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.timing(cardSlide, {
      toValue: 1,
      duration: 700,
      delay: 150,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();
  }, [cardSlide]);

  const wordmarkAnim = useFadeUp(450);
  const headlineAnim = useFadeUp(560);
  const subAnim = useFadeUp(670);
  const buttonAnim = useFadeUp(780);

  return (
    <Screen bg="#8FD3A0" dark={true}>
      <View className="flex-1 bg-[#8FD3A0]">
        {/* Illustration */}
        <View className="flex-1 items-center justify-end overflow-hidden">
          <Scene />
        </View>

        {/* White card */}
        <Animated.View
          style={{
            marginTop: -36,
            borderTopLeftRadius: 36,
            borderTopRightRadius: 36,
            backgroundColor: "#FFFFFF",
            transform: [
              {
                translateY: cardSlide.interpolate({
                  inputRange: [0, 1],
                  outputRange: [160, 0],
                }),
              },
            ],
          }}
        >
          <View className="items-center px-7 pb-10 pt-8">
            <Animated.View style={[wordmarkAnim, { alignItems: "center" }]}>
              <Text className="text-[40px] font-extrabold tracking-tight text-[#1B5E2A]">
                RukLK
              </Text>
              <Text className="mt-1 text-sm text-[#5C8A66]">
                රුක් · පළතුරු · සේවා
              </Text>
            </Animated.View>

            <Animated.View style={headlineAnim}>
              <Text className="mt-5 text-center text-2xl font-extrabold leading-8 text-[#12331A]">
                Trusted hands for your trees and harvest
              </Text>
            </Animated.View>

            <Animated.View style={subAnim}>
              <Text className="mt-3 text-center text-sm leading-5 text-[#6B7F70]">
                Hire tree cutters and coconut harvesters, or sell your fruit,
                all in one app.
              </Text>
            </Animated.View>

            <Animated.View style={[buttonAnim, { width: "100%" }]}>
              <TouchableOpacity
                onPress={() => router.push("/register")}
                activeOpacity={0.85}
                accessibilityRole="button"
                className="mt-7 h-14 w-full items-center justify-center rounded-2xl bg-[#1B5E2A]"
              >
                <Text className="text-base font-bold text-white">
                  Get Started
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => router.push("/login")}
                activeOpacity={0.7}
                accessibilityRole="button"
                hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                className="mt-5 items-center"
              >
                <Text className="text-sm text-[#5C6B60]">
                  Already have an account?{" "}
                  <Text className="font-bold text-[#1B5E2A]">Sign In</Text>
                </Text>
              </TouchableOpacity>
            </Animated.View>
          </View>
        </Animated.View>
      </View>
    </Screen>
  );
};



export default LandingScreen;