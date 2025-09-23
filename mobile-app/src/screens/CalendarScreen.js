import React, { useContext } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useTranslation } from 'react-i18next';
import { ThemeContext } from '../context/ThemeContext';
import { themes } from '../theme/theme';
import CalendarWithViolations from '../components/CalendarWithViolations';

export default function CalendarScreen() {
  const { t, i18n } = useTranslation();
  const { theme } = useContext(ThemeContext);
  const currentTheme = themes[theme] || themes.white; 
  const styles = getStyles(currentTheme);

  return (
    <View style={styles.container}>
      <Text style={styles.text}>{t('calendar')}</Text>
      <View style={styles.calendarWrapper}>
        <CalendarWithViolations />
      </View>
    </View>
  );
}

const getStyles = (theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.background,
      paddingTop: 60,
      paddingHorizontal: 16,
    },
    text: {
      color: theme.text,
      fontSize: 24,
      textAlign: 'center',
      marginBottom: 20,
    },
    calendarWrapper: {
      flex: 1,
    },
  });
