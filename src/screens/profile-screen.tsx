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
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
            <Text>Profile Screen</Text>
            
            {/* <Animated.View
                style={[
                    StyleSheet.absoluteFill,
                    {
                        alignItems: 'center',
                        justifyContent: 'center',
                        opacity: 1
                    },
                ]}>
                <Svg height="50%" width="50%" viewBox="0 0 100 100">
                    <AnimatedCircle
                        cx="50"
                        cy="50"
                        r={radiusAnim}
                        stroke="blue"
                        strokeWidth="2.5"
                        fill="green"
                    />
                    <Rect
                        x="15"
                        y="15"
                        width="70"
                        height="70"
                        stroke="red"
                        strokeWidth="2"
                        fill="yellow"
                    />
                </Svg>

            </Animated.View> */}
        </View>
    );
}