import React, { useContext } from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import CalendarScreen from '../screens/CalendarScreen';
import MapScreen from '../screens/MapScreen';
import NewViolationScreen from '../screens/NewViolationScreen';
import { useTranslation } from 'react-i18next';
import { Ionicons } from '@expo/vector-icons';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ViolationsListScreen from '../screens/ViolationsListScreen';
import { ThemeContext } from '../context/ThemeContext'; 
import { themes } from '../theme/theme';
const Tab = createBottomTabNavigator();
const CalendarStack = createNativeStackNavigator();

function CalendarStackScreen() {
  const { t } = useTranslation();
  return (
    <CalendarStack.Navigator screenOptions={{ headerShown: false }}>
      <CalendarStack.Screen
        name="CalendarMain"
        component={CalendarScreen}
        options={{ title: t('calendar') }}
      />
      <CalendarStack.Screen
        name="ViolationsList"
        component={ViolationsListScreen}
        options={{ title: t('violations_on') }}
      />
    </CalendarStack.Navigator>
  );
}

export default function BottomTabs() {
  const { t } = useTranslation();
  const { theme: currentThemeName } = useContext(ThemeContext); 
  const currentTheme = themes[currentThemeName] || themes.white; 

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ color, size }) => {
          let iconName;
          if (route.name === 'Calendar') iconName = 'calendar';
          else if (route.name === 'Map') iconName = 'map';
          else iconName = 'add-circle';
          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: currentTheme.buttonBackground, 
        tabBarInactiveTintColor: currentTheme.text, 
        tabBarStyle: { backgroundColor: currentTheme.background }, 
        tabBarLabelStyle: { fontSize: 12, color: currentTheme.text }, 
        headerShown: false,
      })}
    >
      <Tab.Screen name="Calendar" component={CalendarStackScreen} options={{ title: t('calendar') }} />
      <Tab.Screen name="Map" component={MapScreen} options={{ title: t('map') }} />
      <Tab.Screen name="New" component={NewViolationScreen} options={{ title: t('new_violation') }} />
    </Tab.Navigator>
  );
}
