import React, { useContext } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { ThemeContext } from '../context/ThemeContext';
import { themes } from '../theme/theme';

const HomeScreen = () => {
  const { theme: currentThemeName } = useContext(ThemeContext);
  const currentTheme = themes[currentThemeName] || themes.white; 
  const styles = getStyles(currentTheme);

  return (
    <View style={styles.container}>
      <Text style={styles.text}>🏠 Welcome to the Home Screen!</Text>
    </View>
  );
};

export default HomeScreen;

const getStyles = (theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: theme.background,
    },
    text: {
      fontSize: 22,
      color: theme.text,
    },
  });