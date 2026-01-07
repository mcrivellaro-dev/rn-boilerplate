/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import {
  StatusBar,
  StyleSheet,
  useColorScheme,
  View,
  Text,
  AppRegistry,
} from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import { AppRootStack } from './src/routing/routing-stack';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import i18nextConfig from './src/utils/translations/i18nextConfig';
import { useEffect } from 'react';
import i18next from 'i18next';
import {
  I18nextProvider,
  initReactI18next,
  useTranslation,
} from 'react-i18next';
import { Provider } from 'react-redux';
import { store } from './src/store';
import SplashScreen from 'react-native-splash-screen';
import { AuthProvider, WorksProvider } from './src/app-state-context';
import ReactNativeBiometrics, { BiometryTypes } from 'react-native-biometrics'

import "./global.css"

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
      <AuthProvider>
        <WorksProvider>
          <SafeAreaProvider>
            <StatusBar
              barStyle={isDarkMode ? 'dark-content' : 'dark-content'}
            />
            <AppRootStack />
          </SafeAreaProvider>
        </WorksProvider>
      </AuthProvider>
    </Provider>
  );
}

export default App;
