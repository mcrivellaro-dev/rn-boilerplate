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
import { AppRootStack } from './src/routing/routing-stack';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import i18nextConfig from './src/utils/translations/i18nextConfig';
import { useEffect } from 'react';
import i18next from 'i18next';
import { useTranslation } from 'react-i18next';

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
  const init = async () => {
    i18nextConfig.initalizeI18Next();
  };
  const isDarkMode = useColorScheme() === 'dark';
  const { i18n } = useTranslation();


  useEffect(() => {
    init();
    i18n.changeLanguage('en');
  }, []);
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
