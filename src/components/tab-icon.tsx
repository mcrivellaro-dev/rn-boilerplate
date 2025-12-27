import Ionicons from "@react-native-vector-icons/ionicons";
import { PlatformPressable } from "@react-navigation/elements";
import { useLinkBuilder, useTheme } from "@react-navigation/native";
import { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { Animated, Easing, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export function TabIcon({
    label,
    options,
    navigation,
    route,
    isFocused,
    iconName
}: any) {

    const { buildHref } = useLinkBuilder();
    const insets = useSafeAreaInsets();
    const { colors } = useTheme();
    const { t } = useTranslation();

    const AnimatedIcon = Animated.createAnimatedComponent(Ionicons);
    let animatedDimension = useRef(new Animated.Value(16)).current;

    // useEffect(() => {

    //     if (isFocused) {
    //         Animated.timing(animatedDimension, {
    //             toValue: 20,
    //             duration: 600,
    //             useNativeDriver: false,
    //             easing: Easing.linear
    //         }).start();

    //     } else {
    //         Animated.timing(animatedDimension, {
    //             toValue: 16,
    //             duration: 600,
    //             useNativeDriver: false,
    //             easing: Easing.linear
    //         }).start();
    //     }
    // }, [isFocused])

    useEffect(() => {

    }, [animatedDimension]);

    const onPress = () => {
        const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
        });

        if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name, route.params);
        }
    };

    const onLongPress = () => {
        navigation.emit({
            type: 'tabLongPress',
            target: route.key,
        });
    };

    return (
        <PlatformPressable
            href={buildHref(route.name, route.params)}
            accessibilityState={isFocused ? { selected: true } : {}}
            accessibilityLabel={options.tabBarAccessibilityLabel}
            onPress={onPress}
            onLongPress={onLongPress}
            style={{
                flex: 1,
                flexDirection: 'column',
                alignItems: 'center',
                height: 92,
                justifyContent: 'space-between',
                borderColor: isFocused ? colors.primary : colors.text,
                paddingBottom: insets.bottom,
            }}>
            <View style={{
                flex: 1,
                backgroundColor: isFocused ? colors.primary : 'transparent',
                maxHeight: 6,
                width: '100%',
                borderBottomEndRadius: isFocused ? 8 : 0,
                borderBottomStartRadius: isFocused ? 8 : 0,
                marginLeft: 12,
                marginRight: 12,
                maxWidth: 58
            }}>

            </View>
            <View style={{ paddingTop: 12, position: 'relative' }}>
                <Ionicons name={iconName}
                    // style={{ fontSize: animatedDimension }}
                    size={18}
                    color={isFocused ? colors.primary : colors.text} />
            </View>
            <Text style={{
                color: isFocused ? colors.primary : colors.text,
                height: 22,
                fontSize: 12,
                marginBottom: 8
            }}>
                {t('tabs.' + label)}
            </Text>
        </PlatformPressable>
    );
}