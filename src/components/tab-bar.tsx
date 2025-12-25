import Ionicons from "@react-native-vector-icons/ionicons";
import { BottomTabBarProps } from "@react-navigation/bottom-tabs";
import { PlatformPressable } from "@react-navigation/elements";
import { useLinkBuilder, useTheme } from "@react-navigation/native";
import { useTranslation } from "react-i18next";
import { Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";


export function AppTabBar({ state, descriptors, navigation }: BottomTabBarProps) {
    const { colors } = useTheme();
    const { buildHref } = useLinkBuilder();
    const insets = useSafeAreaInsets();
    const { t, i18n } = useTranslation();


    return (
        <View style={{ flexDirection: 'row', position: 'relative', backgroundColor: 'white' }}>
            {state.routes.map((route, index) => {
                const { options } = descriptors[route.key];
                const isFocused = state.index === index;
                let iconName: any = 'home';
                console.log('rooute', route)
                // console.log('state', state)
                // console.log('descriptors', descriptors)
                if (route.name === 'home') {
                    iconName = isFocused
                        ? 'home'
                        : 'home-outline';
                } else if (route.name === 'profile') {
                    iconName = isFocused ? 'body' : 'body-outline';
                } else if (route.name === 'works') {
                    iconName = isFocused ? 'bookmark' : 'bookmark-outline';
                } else if (route.name === 'messages') {
                    iconName = isFocused ? 'chatbox-ellipses' : 'chatbox-ellipses-outline';
                }

                const label: any =
                    options.tabBarLabel !== undefined
                        ? options.tabBarLabel
                        : options.title !== undefined
                            ? options.title
                            : route.name;

                // console.log('label', label)
                // console.log('labelT', t('tabs.' + label))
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
                            justifyContent: 'flex-start',
                            borderColor: isFocused ? colors.primary : colors.text,
                            paddingBottom: insets.bottom,
                        }}
                        key={index}>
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
                            <Ionicons name={iconName} size={18} color={isFocused ? colors.primary : colors.text} />
                        </View>
                        <Text style={{ color: isFocused ? colors.primary : colors.text, height: 22, fontSize: 12 }}>
                            {t('tabs.' + label)}
                        </Text>
                    </PlatformPressable>
                );
            })}
        </View>
    )
}