import React, { useState, useEffect, useContext } from 'react';
import { StyleSheet, View, Text } from 'react-native';
import { Calendar } from 'react-native-calendars';
import { useTranslation } from 'react-i18next';
import { ThemeContext } from '../context/ThemeContext';
import { themes } from '../theme/theme';
import { fetchViolations } from '../services/api';
import { useNavigation } from '@react-navigation/native';

export default function CalendarWithViolations() {
  const { t } = useTranslation();
  const { theme: currentThemeName } = useContext(ThemeContext);
  const currentTheme = themes[currentThemeName] || themes.white; 
  const styles = getStyles(currentTheme);
  const navigation = useNavigation();

  const [violations, setViolations] = useState([]);
  const [markedDates, setMarkedDates] = useState({});
  const [selectedDate, setSelectedDate] = useState('');

  useEffect(() => {
    loadViolations();
  }, []);

  const loadViolations = async () => {
    try {
      const allViolations = await fetchViolations();
      setViolations(allViolations);
      const marked = {};
      const today = new Date();
      const todayDateString = today.toISOString().split('T')[0];

      allViolations.forEach((violation) => {
        const date = new Date(violation.createdAt);
        const dateString = date.toISOString().split('T')[0];
        marked[dateString] = { marked: true, dotColor: currentTheme.buttonBackground, textColor: currentTheme.text };
      });

      if (!marked[todayDateString]) {
        marked[todayDateString] = {
          selected: true,
          selectedDayBackgroundColor: currentTheme.buttonBackground,
          selectedDayTextColor: currentTheme.buttonText,
        };
      } else {
        marked[todayDateString] = {
          ...marked[todayDateString],
          selected: true,
          selectedDayBackgroundColor: currentTheme.buttonBackground,
          selectedDayTextColor: currentTheme.buttonText,
        };
      }
      setMarkedDates(marked);
    } catch (error) {
      console.error("Помилка завантаження правопорушень для календаря:", error);
    }
  };

  const onDayPress = (day) => {
    setSelectedDate(day.dateString);
    console.log('Вибрана дата:', day.dateString);
    navigation.navigate('ViolationsList', { date: day.dateString });
  };

  return (
    <View style={styles.container}>
      <Calendar
        onDayPress={onDayPress}
        markedDates={markedDates}
        theme={{
          backgroundColor: currentTheme.background,
          calendarBackground: currentTheme.background,
          textSectionTitleColor: currentTheme.text,
          selectedDayBackgroundColor: currentTheme.buttonBackground,
          selectedDayTextColor: currentTheme.buttonText,
          todayTextColor: currentTheme.text,
          dayTextColor: currentTheme.text,
          textDisabledColor: currentTheme.disabledText,
          dotColor: currentTheme.buttonBackground,
          selectedDotColor: currentTheme.buttonText,
          arrowColor: currentTheme.text,
          monthTextColor: currentTheme.text,
          textDayFontFamily: 'monospace',
          textMonthFontFamily: 'monospace',
          textDayHeaderFontFamily: 'monospace',
          textDayFontSize: 16,
          textMonthFontSize: 16,
          textDayHeaderFontSize: 16,
        }}
      />
      {selectedDate && (
        <View style={styles.selectedDateContainer}>
          <Text style={styles.selectedDateText}>{t('violations_on')} {selectedDate}</Text>
        </View>
      )}
    </View>
  );
}

const getStyles = (theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      paddingTop: 20,
    },
    selectedDateContainer: {
      marginTop: 20,
      padding: 10,
      backgroundColor: theme.buttonBackground,
      borderRadius: 5,
      alignItems: 'center',
    },
    selectedDateText: {
      color: theme.buttonText,
      fontSize: 18,
      fontWeight: 'bold',
    },
  });
