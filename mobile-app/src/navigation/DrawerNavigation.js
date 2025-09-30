import React, { useContext, useState } from 'react';
import { createDrawerNavigator, DrawerContentScrollView } from '@react-navigation/drawer';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import BottomTabs from './BottomTabs';
import ViolationsListScreen from '../screens/ViolationsListScreen';
import { useTranslation } from 'react-i18next';
import { ThemeContext } from '../context/ThemeContext';
import { changeLanguage } from '../i18n/i18n';
import { themes } from '../theme/theme'; 
import { Ionicons } from '@expo/vector-icons'; 

const Drawer = createDrawerNavigator();

const CustomDrawerContent = ({ navigation, onLogout }) => {
  // console.log('CustomDrawerContent is rendering.'); // Закоментовано
  const { t, i18n } = useTranslation();
  const { theme, changeTheme } = useContext(ThemeContext);
  // console.log('CustomDrawerContent - theme from context:', theme); // Закоментовано
  const currentTheme = themes[theme] || themes.white; 
  // console.log('CustomDrawerContent - currentTheme after fallback:', currentTheme); // Закоментовано
  const styles = getStyles(currentTheme);
  const [selectedLanguage, setSelectedLanguage] = useState(i18n.language);
  const [selectedTheme, setSelectedTheme] = useState(theme); 

  const handleLanguageChange = async (lang) => {
    await changeLanguage(lang);
    setSelectedLanguage(lang);
  };

  const handleThemeChange = (newTheme) => {
    changeTheme(newTheme);
    setSelectedTheme(newTheme);
  };

  return (
    <View style={[styles.drawerContent, { flex: 1, padding: 20 }]}>
      <TouchableOpacity
        style={[styles.option, { marginBottom: 20 }]}
        onPress={() => navigation.navigate('Home')}
      >
        <Ionicons name="home" size={24} color={currentTheme.text} style={styles.optionIcon} />
        <Text style={[styles.optionText, { fontWeight: 'bold' }]}>
          {t('welcome') || 'Велком'}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.option, { marginBottom: 20 }]}
        onPress={() => navigation.navigate('LocalViolations')}
      >
        <Ionicons name="list" size={24} color={currentTheme.text} style={styles.optionIcon} />
        <Text style={[styles.optionText, { fontWeight: 'bold' }]}>
          {t('Локальні порушення') || 'local_violations'}
        </Text>
      </TouchableOpacity>


      <Text style={styles.sectionTitle}>{t('select_language')}</Text>
      {[
        { code: 'uk', label: '🇺🇦 Українська' },
        { code: 'en', label: '🇬🇧 English' },
        { code: 'pl', label: '🇵🇱 Polski' },
      ].map(({ code, label }) => (
        <TouchableOpacity
          key={code}
          style={styles.option}
          onPress={() => handleLanguageChange(code)}
        >
          <View style={styles.radioCircle}>
            {selectedLanguage === code && <View style={styles.selectedRb} />}
          </View>
          <Text style={styles.optionText}>{label}</Text>
        </TouchableOpacity>
      ))}

      <Text style={[styles.sectionTitle, { marginTop: 30 }]}>{t('change_theme')}</Text>
      {[
        { key: 'white', label: t('theme_white') || 'Біла' },
        { key: 'black', label: t('theme_black') || 'Чорна' },
      ].map(({ key, label }) => (
        <TouchableOpacity
          key={key}
          style={styles.option}
          onPress={() => handleThemeChange(key)}
        >
          <View style={styles.radioCircle}>
            {selectedTheme === key && <View style={styles.selectedRb} />}
          </View>
          <Text style={styles.optionText}>{label}</Text>
        </TouchableOpacity>
      ))}

      <TouchableOpacity
        style={[styles.logoutButton, { marginTop: 40 }]}
        onPress={onLogout}
      >
        <Ionicons name="log-out" size={24} color={currentTheme.buttonText} style={styles.optionIcon} />
        <Text style={styles.logoutText}>{t('logout') || 'Вийти'}</Text>
      </TouchableOpacity>
    </View>
  );
};

export default function DrawerNavigation({ onLogout }) {
  const { t } = useTranslation();

  return (
    <Drawer.Navigator
      initialRouteName="Home"
      drawerContent={(props) => <CustomDrawerContent {...props} onLogout={onLogout} />}
    >
      <Drawer.Screen
        name="Home"
        component={BottomTabs}
        options={{ title: t('welcome') || 'Велком' }}
      />
      <Drawer.Screen
        name="LocalViolations"
        component={ViolationsListScreen}
        options={{ title: t('local_violations') || 'Локальні порушення' }}
      />
    </Drawer.Navigator>
  );
}

const getStyles = (theme) =>
  StyleSheet.create({
    sectionTitle: {
      fontSize: 18,
      fontWeight: 'bold',
      marginBottom: 10,
      color: theme.text,
    },
    option: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 10,
    },
    radioCircle: {
      height: 20,
      width: 20,
      borderRadius: 10,
      borderWidth: 2,
      borderColor: theme.borderColor,
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: 10,
    },
    selectedRb: {
      width: 10,
      height: 10,
      borderRadius: 5,
      backgroundColor: theme.text,
    },
    optionText: {
      fontSize: 16,
      color: theme.text,
    },
    logoutButton: {
      marginTop: 20,
      paddingVertical: 10,
      backgroundColor: theme.buttonBackground,
      borderRadius: 5,
      alignItems: 'center',
    },
    logoutText: {
      color: theme.buttonText,
      fontSize: 16,
      fontWeight: 'bold',
    },
    drawerContent: {
      backgroundColor: theme.background,
    },
    optionIcon: {
      marginRight: 10,
    },
  });
