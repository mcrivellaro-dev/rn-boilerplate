import { createNativeStackNavigator, NativeStackNavigationOptions } from "@react-navigation/native-stack";
import { HomeScreen } from "../screens/home-screen";
import { DetailsScreen } from "../screens/details-screen";
import { NavigationContainer, useLinkBuilder, useTheme } from "@react-navigation/native";
import { StyleSheet, TouchableOpacity, useWindowDimensions, View } from "react-native";
import { PlatformPressable, Text } from "@react-navigation/elements";
import { BottomTabBarProps, BottomTabNavigationOptions, createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Ionicons from "@react-native-vector-icons/ionicons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ProfileScreen } from "../screens/profile-screen";
import { AppTabBar } from "../components/tab-bar";

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const tabScreenOptions: BottomTabNavigationOptions = {
    title: 'My home',
    headerStyle: {
        backgroundColor: '#f4511e',

    },
    headerTintColor: '#fff',
    headerTitleStyle: {
        fontWeight: 'bold',
        fontFamily: 'Roboto',
    },
}

const styles = StyleSheet.create({
    containerStyle: {
        flex: 1,
        flexDirection: 'column',
        justifyContent: 'flex-start',
        alignItems: 'center',
        padding: 0,
        margin: 0,
        backgroundColor: 'green'
    },
    upperBarStyle: {
        flex: 1,
        height: 6,
        padding: 0,
        margin: 0,
        borderBottomEndRadius: 4,
        borderBottomStartRadius: 4,
    }
})

type TabIconElementType = { iconName: any, size: number, color: string }

const TabIconElement = ({ iconName, size, color }: TabIconElementType) => {
    const { height, width, scale, fontScale } = useWindowDimensions();


    return (
        <View style={{
            ...styles.containerStyle,
            width: width / 2,
            height: '100%'
        }}>
            {/* <View style={{
                ...styles.upperBarStyle,
                width: width / 4,
                backgroundColor: color,
            }} /> */}

            <Ionicons name={iconName} size={size} color={color} />
        </View>
    )
}

type RouteType = { route: { name: string } }
type TabBarIconType = { focused: boolean, color: string, size: number }

const screenOptions = ({ route }: RouteType) => ({
    tabBarIcon: ({ focused, color, size }: TabBarIconType) => {
        let iconName: any = 'home';
        if (route.name === 'home') {
            iconName = focused
                ? 'home'
                : 'home-outline';
        } else if (route.name === 'details') {
            iconName = focused ? 'body' : 'body-outline';
        }

        // You can return any component that you like here!
        return <Ionicons name={iconName} size={size} color={color} />;
    },
    tabBarActiveTintColor: 'tomato',
    tabBarInactiveTintColor: 'gray',
})

export function TabsStack() {
    const { colors } = useTheme();

    return (
        <Tab.Navigator
            screenOptions={screenOptions}
            tabBar={(props) => <AppTabBar {...props} />}
        >
            <Tab.Screen
                name="home"
                component={HomeScreen}
                options={{
                    ...tabScreenOptions, headerStyle: {
                        backgroundColor: colors.primary,
                    },
                }} />
            <Tab.Screen
                name="details"
                component={DetailsScreen}
                options={{
                    ...tabScreenOptions, title: 'Details', headerStyle: {
                        backgroundColor: colors.primary,
                    }
                }} />
            <Tab.Screen
                name="profile"
                component={ProfileScreen}
                options={{
                    ...tabScreenOptions, title: 'Profile', headerStyle: {
                        backgroundColor: colors.primary,
                    }
                }} />
        </Tab.Navigator>
    );
}

// const rootStackScreenOptions: NativeStackNavigationOptions = { headerStyle: { backgroundColor: 'tomato' } }
// const stackScreenOptions: NativeStackNavigationOptions = {
//     title: 'My home',
//     headerStyle: {
//         backgroundColor: '#f4511e',

//     },
//     headerTintColor: '#fff',
//     headerTitleStyle: {
//         fontWeight: 'bold',
//         fontFamily: 'Roboto',
//     },

// }

// export function RootStack() {
//     return (
//         <Stack.Navigator
//             initialRouteName="Home"
//             screenOptions={rootStackScreenOptions}>
//             <Stack.Screen name="Home" component={HomeScreen} options={stackScreenOptions} />
//             <Stack.Screen name="details" component={DetailsScreen} options={stackScreenOptions} />
//             {/* <Stack.Screen name="details" component={DetailsScreen} options={{
//                 headerTitle: () => <CustomHeader />,
//             }} /> */}

//         </Stack.Navigator>
//     );
// }

export function AppRootStack() {
    return <NavigationContainer>
        <TabsStack />
    </NavigationContainer>
}
