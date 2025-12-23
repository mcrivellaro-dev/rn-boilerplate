/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { StatusBar, StyleSheet, useColorScheme, View, Text, AppRegistry } from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import { AppRootStack } from './src/routing/routing-stack';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import i18nextConfig from './src/utils/translations/i18nextConfig';
import { useEffect } from 'react';
import i18next from 'i18next';
import { I18nextProvider, initReactI18next, useTranslation } from 'react-i18next';
import { Provider } from 'react-redux';
import { store } from './src/store'
import SplashScreen from 'react-native-splash-screen';


function App() {
  const initTranslations = async () => {
    i18nextConfig.initalizeI18Next();
  };
  const isDarkMode = useColorScheme() === 'dark';

  useEffect(() => {
    SplashScreen.hide();
    initTranslations();
  }, []);

  return (
    <Provider store={store}>
      <SafeAreaProvider style={styles.container}>
        <StatusBar barStyle={isDarkMode ? 'dark-content' : 'dark-content'} />

        <AppRootStack />
      </SafeAreaProvider>
    </Provider>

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
