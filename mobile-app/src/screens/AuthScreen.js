import React, { useState, useContext } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert, TouchableOpacity } from 'react-native';
import { useTranslation } from 'react-i18next';
import { ThemeContext } from '../context/ThemeContext';
import { themes } from '../theme/theme';
import { loginUser, registerUser } from '../services/api';

export default function AuthScreen({ onLogin }) {
  const { t } = useTranslation();
  const { theme } = useContext(ThemeContext);
  const currentTheme = themes[theme] || themes.white; 
  const styles = getStyles(currentTheme);

  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const validateEmail = (email) => {
    const re = /^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(String(email).toLowerCase());
  };

  const handleAuth = async () => {
    if (!email || !password) {
      Alert.alert('Error', t('fill_all_fields'));
      return;
    }

    if (!validateEmail(email)) {
      Alert.alert('Error', t('invalid_email'));
      return;
    }

    if (!isLogin && password !== confirmPassword) {
      Alert.alert('Error', 'Passwords do not match!');
      return;
    }

    if (isLogin) {
      
      // console.log('Login attempt:', { email, password }); 
      try {
        await loginUser(email, password);
        Alert.alert('Success', `Logged in as ${email}`);
        onLogin(); 
      } catch (error) {
        // console.error('Login failed:', error); 
        Alert.alert('Error', 'Failed to log in.');
      }
    } else {
      
      // console.log('Register attempt:', { email, password }); 
      try {
        await registerUser(email, password);
        Alert.alert('Success', `Registered as ${email}. Please log in.`);
        setIsLogin(true); 
      } catch (error) {
        // console.error('Registration failed:', error); 
        Alert.alert('Error', 'Failed to register.');
      }
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{isLogin ? t('login') : t('register')}</Text>

      <TextInput
        style={styles.input}
        placeholder="Email"
        placeholderTextColor={currentTheme.text}
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />
      <TextInput
        style={styles.input}
        placeholder={t('password')}
        placeholderTextColor={currentTheme.text}
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      {!isLogin && (
        <TextInput
          style={styles.input}
          placeholder="Confirm Password"
          placeholderTextColor={currentTheme.text}
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          secureTextEntry
        />
      )}

      <TouchableOpacity style={styles.button} onPress={handleAuth}>
        <Text style={styles.buttonText}>{isLogin ? t('login') : t('register')}</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => setIsLogin(!isLogin)} style={styles.switchButton}>
        <Text style={styles.switchButtonText}>
          {isLogin ? t('no_account') : t('have_account')}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const getStyles = (theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: theme.background,
      padding: 20,
    },
    title: {
      fontSize: 32,
      fontWeight: 'bold',
      color: theme.text,
      marginBottom: 30,
    },
    input: {
      width: '100%',
      height: 50,
      borderColor: theme.text,
      borderWidth: 1,
      borderRadius: 8,
      paddingHorizontal: 15,
      marginBottom: 15,
      color: theme.text,
      fontSize: 16,
    },
    button: {
      width: '100%',
      height: 50,
      backgroundColor: theme.buttonBackground,
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: 8,
      marginTop: 10,
    },
    buttonText: {
      color: theme.buttonText,
      fontSize: 18,
      fontWeight: 'bold',
    },
    switchButton: {
      marginTop: 20,
    },
    switchButtonText: {
      color: theme.text,
      fontSize: 16,
    },
  });
