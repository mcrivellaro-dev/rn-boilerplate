import { useNavigation, useRoute } from "@react-navigation/native";
import { useEffect, useRef } from "react";
import { Animated, Easing, ScrollView, StyleSheet, Text, View } from "react-native";
import Svg, {
  Circle,
  Ellipse,
  G,
  Text as Svgtext,
  TSpan,
  TextPath,
  Path,
  Polygon,
  Polyline,
  Line,
  Rect,
  Use,
  Image,
  Symbol,
  Defs,
  LinearGradient,
  RadialGradient,
  Stop,
  ClipPath,
  Pattern,
  Mask,
} from 'react-native-svg';

export function ProfileScreen() {
  // const { name } = useRoute();
  // let AnimatedScrollView = Animated.createAnimatedComponent(ScrollView)
  // let AnimatedCircle = Animated.createAnimatedComponent(Circle)

  // const fadeAnim = useRef(new Animated.Value(0)).current;
  // let radiusAnim = useRef(new Animated.Value(10)).current;

  // useEffect(() => {
  //     Animated.timing(fadeAnim, {
  //         toValue: 1,
  //         duration: 10000,
  //         useNativeDriver: true,
  //     }).start();
  // }, [fadeAnim]);

  // useEffect(() => {
  //     Animated.timing(radiusAnim, {
  //         toValue: 45,
  //         duration: 1000,
  //         useNativeDriver: true,
  //         easing: Easing.bounce
  //     }).start();
  // }, [radiusAnim]);

  // useEffect(() => {
  //     console.log('navigation', name)
  //     // Animated.timing(radiusAnim, {
  //     //     toValue: 0,
  //     //     duration: 1000,
  //     //     useNativeDriver: true,
  //     //     easing: Easing.bounce
  //     // }).start();
  //     if (name === 'profile') {
  //         Animated.timing(radiusAnim, {
  //             toValue: 45,
  //             duration: 1000,
  //             useNativeDriver: true,
  //             easing: Easing.bounce
  //         }).start();
  //     } else {
  //         Animated.timing(radiusAnim, {
  //             toValue: 0,
  //             duration: 1000,
  //             useNativeDriver: true,
  //             easing: Easing.bounce
  //         }).start();
  //     }
  // }, [name])

  return (
    <View className="flex-1 items-center justify-center bg-white">
      <View className="flex-1 mr-8 bg-neutral-500">
        <Text className="text-xl font-bold text-blue-500">
          Welcome to Nativewind!
        </Text>
      </View>
      <Text className="text-xl font-bold text-blue-500">
        Welcome to Nativewind!
      </Text>
    </View>
  );
}