import { createNativeStackNavigator, NativeStackNavigationOptions } from "@react-navigation/native-stack";
import { HomeScreen } from "../screens/home-screen";
import { NavigationContainer, useTheme } from "@react-navigation/native";
import { StyleSheet } from "react-native";
import { BottomTabNavigationOptions, createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Ionicons from "@react-native-vector-icons/ionicons";
import { ProfileScreen } from "../screens/profile-screen";
import { AppTabBar } from "../components/tab-bar";
import { useTranslation } from 'react-i18next';
import { WorksScreen } from "../screens/works-screen";
import { MessagesScreen } from "../screens/messages-screen";
import { NotificationsScreen } from "../screens/notifications-screen";
import HomeHeader from "../components/home-header";
import { SearchScreen } from "../screens/search-screen";
import { HomeCardDetailsScreen } from "../screens/home-card-details";
// import { StackNavigationProp } from '@react-navigation/stack';

// const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const tabScreenOptions: BottomTabNavigationOptions = {
    title: 'home',
    // headerTintColor: '#fff',
    headerTitleStyle: {
        // fontWeight: 'bold',
        fontFamily: 'Roboto',
    },
    headerStyle: {
        backgroundColor: 'white',
        elevation: 0,
        shadowOpacity: 0
    },
    headerBackgroundContainerStyle: {
        // marginLeft: 0,
        // marginRight: 0,
        // paddingLeft: 0,
        // maxWidth: '100%'
    }
}

// type TabIconElementType = { iconName: any, size: number, color: string }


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
            tabBar={(props) => <AppTabBar {...props} />}>
            <Tab.Screen
                name="home-tab"
                component={HomeScreen}
                options={{
                    ...tabScreenOptions,
                    headerTitle: () => <HomeHeader />,
                    headerBackgroundContainerStyle: {
                        // marginLeft: 0,
                        // marginRight: 0,
                        // paddingLeft: 0,
                        // maxWidth: '100%'

                    }
                }} />
            <Tab.Screen
                name="works"
                component={WorksScreen}
                options={{
                    ...tabScreenOptions, title: 'myWorks'
                }} />
            <Tab.Screen
                name="messages"
                component={MessagesScreen}
                options={{
                    ...tabScreenOptions, title: 'messages'
                }} />

            <Tab.Screen
                name="profile"
                component={ProfileScreen}
                options={{
                    ...tabScreenOptions, title: 'profile'
                }} />
        </Tab.Navigator>
    );
}

export function AppRootStack() {
    return <NavigationContainer>
        {/* <TabsStack /> */}
        <RootStack />
    </NavigationContainer>
}

const rootStackScreenOptions: NativeStackNavigationOptions = { headerShown: true }
const stackScreenOptions: NativeStackNavigationOptions = {
    title: 'My home',
    headerStyle: {
        backgroundColor: '#f4511e',

    },
    headerTintColor: '#fff',
    headerTitleStyle: {
        fontWeight: 'bold',
        fontFamily: 'Roboto',
    },
    headerShown: false

}
const notificationsScreenOptions: NativeStackNavigationOptions = {
    title: 'Notifications',
    headerStyle: {
        backgroundColor: '#f4511e',

    },
    headerTintColor: '#fff',
    headerTitleStyle: {
        fontWeight: 'bold',
        fontFamily: 'Roboto',
    },
    headerShown: true

}

const Stack = createNativeStackNavigator();

export function RootStack() {
    const { t, i18n } = useTranslation();

    return (
        <Stack.Navigator
            initialRouteName="home"
            screenOptions={rootStackScreenOptions}>
            <Stack.Screen
                name="home"
                component={TabsStack}
                options={stackScreenOptions} />
            <Stack.Screen
                name="notifications"
                component={NotificationsScreen}
                options={{
                    ...notificationsScreenOptions,
                    title: t('notifications'),
                }} />
            <Stack.Group
                navigationKey="modal"
                screenOptions={{ presentation: 'transparentModal' }}
            >
                <Stack.Screen
                    name="search"
                    component={SearchScreen}
                    options={{
                        presentation: 'modal',
                        animation: 'slide_from_bottom',
                        headerShown: false,
                        gestureEnabled: true
                    }} />
                <Stack.Screen
                    name="cardDetails"
                    component={HomeCardDetailsScreen}
                    options={{
                        presentation: 'modal',
                        animation: 'slide_from_bottom',
                        headerShown: true,
                        gestureEnabled: true
                    }} />
            </Stack.Group>


            {/* <Stack.Screen name="details" component={DetailsScreen} options={{
                headerTitle: () => <CustomHeader />,
            }} /> */}

        </Stack.Navigator>
    );
}


