// Глобальна зміна theme в усьому додатку
import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState('white');

  useEffect(() => {
    (async () => {
      const savedTheme = await AsyncStorage.getItem('APP_THEME');
      if (savedTheme) {
        setTheme(savedTheme);
      }
    })();
  }, []);

  const changeTheme = async (newTheme) => {
    if (newTheme === 'white' || newTheme === 'black') {
      setTheme(newTheme);
      await AsyncStorage.setItem('APP_THEME', newTheme);
    } else {
      console.warn(`Attempted to set an invalid theme: ${newTheme}`);
    }
  };

  return (
    <ThemeContext.Provider value={{ theme, changeTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
