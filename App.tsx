/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { StatusBar, StyleSheet, useColorScheme, View, Text } from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import { AppRootStack, RootStack } from './src/routing/routing-stack';
import { NewAppScreen } from '@react-native/new-app-screen';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { HomeScreen } from './src/screens/home-screen';
import { DetailsScreen } from './src/screens/details-screen';

const Stack = createNativeStackNavigator();


// function App() {
//   const isDarkMode = useColorScheme() === 'dark';
//   const insets = useSafeAreaInsets();

//   return (
//     <SafeAreaProvider>
//       {/* <NavigationContainer>

//         <Stack.Navigator
//           initialRouteName="Home"
//           screenOptions={{
//             headerStyle: { backgroundColor: 'tomato' },
//           }}>
//           <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Overview' }} />
//           <Stack.Screen name="details" component={DetailsScreen} />
//         </Stack.Navigator>

//       </NavigationContainer> */}
//     </SafeAreaProvider>

//   );
// }

function App() {
  const isDarkMode = useColorScheme() === 'dark';
  // const insets = useSafeAreaInsets();

  return (
    <SafeAreaProvider style={styles.container}>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      {/* <AppContent /> */}
      <AppRootStack />
    </SafeAreaProvider>
  );
}


// function AppContent() {
//   const safeAreaInsets = useSafeAreaInsets();

//   return (
//     <View style={styles.container}>
//       <NewAppScreen
//         templateFileName="App.tsx"
//         safeAreaInsets={safeAreaInsets}
//       />
//     </View>
//   );
// }


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#00ffff",
    fontFamily: 'Roboto',
    fontSize: 24,
  },
});

export default App;
