import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { AppNavigator } from './src/navigation/AppNavigator';
import { SavedProvider } from './src/context/SavedContext';

export default function App() {
  return (
    <SafeAreaProvider>
      <SavedProvider>
        <NavigationContainer>
          <StatusBar style="dark" />
          <AppNavigator />
        </NavigationContainer>
      </SavedProvider>
    </SafeAreaProvider>
  );
}
