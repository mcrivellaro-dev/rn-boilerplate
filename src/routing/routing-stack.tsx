import { createNativeStackNavigator, NativeStackNavigationOptions } from "@react-navigation/native-stack";
import { HomeScreen } from "../screens/home-screen";
import { DetailsScreen } from "../screens/details-screen";
import { NavigationContainer } from "@react-navigation/native";
import { View } from "react-native";
import { Text } from "@react-navigation/elements";
import { BottomTabNavigationOptions, createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Ionicons from "@react-native-vector-icons/ionicons";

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
    return (
        <Tab.Navigator screenOptions={screenOptions}>
            <Tab.Screen
                name="home"
                component={HomeScreen}
                options={tabScreenOptions} />
            <Tab.Screen
                name="details"
                component={DetailsScreen}
                options={{ ...tabScreenOptions, title: 'Details', }} />
        </Tab.Navigator>
    );
}

const rootStackScreenOptions: NativeStackNavigationOptions = { headerStyle: { backgroundColor: 'tomato' } }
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

}

export function RootStack() {
    return (
        <Stack.Navigator
            initialRouteName="Home"
            screenOptions={rootStackScreenOptions}>
            <Stack.Screen name="Home" component={HomeScreen} options={stackScreenOptions} />
            <Stack.Screen name="details" component={DetailsScreen} options={stackScreenOptions} />
            {/* <Stack.Screen name="details" component={DetailsScreen} options={{
                headerTitle: () => <CustomHeader />,
            }} /> */}

        </Stack.Navigator>
    );
}

function CustomHeader() {
    return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'flex-start' }}>
            <Text>CIAOCIAO</Text>
        </View>
    )
}

export function AppRootStack() {
    return <NavigationContainer>
        <TabsStack />
    </NavigationContainer>
}
