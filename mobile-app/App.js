//тут міняти треба

import 'react-native-gesture-handler';
import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import { View, Text, ActivityIndicator, StyleSheet } from 'react-native'; // Додано StyleSheet
import NetInfo from '@react-native-community/netinfo';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import DrawerNavigation from './src/navigation/DrawerNavigation';
import AuthScreen from './src/screens/AuthScreen';
import { ThemeProvider } from './src/context/ThemeContext';
import { loadLanguage } from './src/i18n/i18n';
import { initDb, fetchUnsyncedViolations, updateViolationSyncStatus } from './src/services/db';
import { syncViolationsToServer, logoutUser } from './src/services/api';
import { themes } from './src/theme/theme';

const Stack = createNativeStackNavigator();

export default function App() {
  const [isReady, setIsReady] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    async function prepareApp() {
      try {
        await loadLanguage();
        await initDb();
        // await syncOfflineViolations(); // Прибрано звідси

        const userToken = await AsyncStorage.getItem('userToken');
        if (userToken) setIsLoggedIn(true);

        console.log('✅ App prepared successfully.');
      } catch (e) {
        console.warn('❌ Failed to prepare app:', e);
      } finally {
        setIsReady(true);
      }
    }

    prepareApp();
  }, []);

  const syncOfflineViolations = async () => {
    const netState = await NetInfo.fetch();

    if (!netState.isConnected) {
      console.log('📴 No internet connection — skipping sync.');
      return;
    }

    try {
      const unsynced = await fetchUnsyncedViolations();

      if (unsynced.length > 0) {
        console.log('🔄 Спроба синхронізації офлайн порушень:', unsynced);
        await syncViolationsToServer(unsynced);
        for (const violation of unsynced) {
          await updateViolationSyncStatus(violation.id);
          console.log(`✅ Violation ${violation.id} synced successfully.`);
        }
        console.log('✅ Усі офлайн порушення синхронізовано.');
      } else {
        console.log('ℹ️ Немає несинхронізованих порушень.');
      }
    } catch (error) {
      console.warn('⚠️ Error syncing offline violations:', error);
    }
  };

  if (!isReady) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: themes.white.background }}>
        <ActivityIndicator size="large" color={themes.white.buttonBackground} />
        <Text style={{ marginTop: 10, fontSize: 16, color: themes.white.text }}>Завантаження...</Text>
      </View>
    );
  }

  // console.log('App component is rendering ThemeProvider.');
  return (
    <ThemeProvider>
      <NavigationContainer>
        <StatusBar style="auto" />
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          {isLoggedIn ? (
            <Stack.Screen name="Drawer">
              {() => <DrawerNavigation onLogout={async () => {
                await logoutUser(); 
                setIsLoggedIn(false);
              }} />}
            </Stack.Screen>
          ) : (
            <Stack.Screen name="Auth">
              {() => <AuthScreen onLogin={async () => {
                setIsLoggedIn(true);
                await syncOfflineViolations(); // Додано сюди
              }} />}
            </Stack.Screen>
          )}
        </Stack.Navigator>
      </NavigationContainer>
    </ThemeProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  text: {
    fontSize: 24,
    fontWeight: 'bold',
  },
});
