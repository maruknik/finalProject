import React, { useContext, useState, useEffect } from 'react';
import { View, Text, StyleSheet, Button, Image, TextInput, Alert, ScrollView, FlatList, TouchableOpacity } from 'react-native';
import { useTranslation } from 'react-i18next';
import { ThemeContext } from '../context/ThemeContext';
import { themes } from '../theme/theme';
import * as ImagePicker from 'expo-image-picker';
import * as Location from 'expo-location';
import NetInfo from '@react-native-community/netinfo';
import { uploadToCloudinary } from '../utils/uploadToCloudinary';
import { insertViolation } from '../services/db';
import { createViolation, fetchViolations as fetchApiViolations } from '../services/api';

export default function NewViolationScreen() {
  const { t } = useTranslation();
  const { theme } = useContext(ThemeContext);
  const currentTheme = themes[theme] || themes.white; 
  const styles = getStyles(currentTheme);

  const [title, setTitle] = useState('');
  const [violationDescription, setViolationDescription] = useState('');
  const [imageUri, setImageUri] = useState(null);
  const [location, setLocation] = useState(null);
  const [errorMsg, setErrorMsg] = useState(null);
  const [violations, setViolations] = useState([]); 

  useEffect(() => {
    loadViolations();
  }, []);

  const loadViolations = async () => {
    try {
      const allViolations = await fetchApiViolations();
      console.log("Усі збережені правопорушення з бекенду:", allViolations);
      setViolations(allViolations);
    } catch (error) {
      console.error("Помилка завантаження правопорушень з бекенду:", error);
    }
  };

  const handleTakePhoto = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission required', 'Need camera permissions.');
      return;
    }
    const result = await ImagePicker.launchCameraAsync({ quality: 1 });
    if (!result.canceled) {
      setImageUri(result.assets[0].uri);
    }
  };

  const handleSaveViolation = async () => {
    if (!title || !violationDescription || !imageUri) {
      Alert.alert('Error', 'Please provide a title, description, and a photo.');
      return;
    }


    let { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') {
      setErrorMsg('Permission to access location was denied');
      Alert.alert('Error', 'Permission to access location was denied');
      return;
    }

    let currentLocation = await Location.getCurrentPositionAsync({});
    setLocation(currentLocation);

    const date = new Date().getTime();
    const latitude = currentLocation.coords.latitude;
    const longitude = currentLocation.coords.longitude;

    let finalPhotoUrl = imageUri;
    let synced = 0;


    const netState = await NetInfo.fetch();
    if (netState.isConnected) {
      try {
       
        const cloudinaryUrl = await uploadToCloudinary(imageUri);
        finalPhotoUrl = cloudinaryUrl;
        synced = 1;
        console.log('✅ Фото успішно завантажене на Cloudinary');
      
        const serverData = {
          title: title, 
          description: violationDescription, 
          photoUrl: finalPhotoUrl,
          latitude: latitude, 
          longitude: longitude,
        };
        
        console.log('📊 Дані для відправки на сервер:', serverData);

      
        try {
          await createViolation(serverData);
          console.log('✅ Дані успішно відправлені на сервер.');
        } catch (serverError) {
          console.warn('⚠️ Не вдалося відправити дані на сервер:', serverError.message);
          synced = 0;
        }
      } catch (err) {
        console.warn('⚠️ Не вдалося завантажити фото на Cloudinary:', err.message);
      }
    } else {
      console.log('📴 Немає інтернету — зберігаємо локально');
    }


    try {
      await insertViolation(
        title, 
        violationDescription,
        finalPhotoUrl,
        date,
        latitude,
        longitude
      );
      Alert.alert('✅ Успіх', synced ? 'Порушення синхронізовано!' : 'Порушення збережено локально!');
      setTitle('');
      setViolationDescription('');
      setImageUri(null);
      loadViolations(); 
    } catch (err) {
      console.log('DB Save Error:', err);
      Alert.alert('❌ Помилка', 'Не вдалося зберегти порушення локально.');
    }
  };

  const renderViolationItem = ({ item }) => (
    <View style={styles.violationItem}>
      <Text style={styles.violationDescription}>{item.title}</Text>
      {item.description && <Text style={styles.violationDescription}>{item.description}</Text>}
      {item.photoUrl && <Image source={{ uri: item.photoUrl }} style={styles.violationImage} />}
      <Text style={styles.violationDate}>Дата: {new Date(item.createdAt).toLocaleString()}</Text>
      <Text style={styles.violationLocation}>Широта: {item.latitude}, Довгота: {item.longitude}</Text>
    </View>
  );

  return (
    <FlatList
      style={styles.container}
      data={violations}
      renderItem={renderViolationItem}
      keyExtractor={(item) => item.id.toString()}
      ListHeaderComponent={
        <View>
          <Text style={styles.text}>{t('new_violation')}</Text>
          <TextInput
            style={styles.input}
            placeholder={t('title_placeholder')}
            placeholderTextColor={currentTheme.text}
            value={title}
            onChangeText={setTitle}
          />
          <TextInput
            style={styles.input}
            placeholder={t('description_placeholder')}
            placeholderTextColor={currentTheme.text}
            value={violationDescription}
            onChangeText={setViolationDescription}
            multiline
          />
          <TouchableOpacity style={styles.button} onPress={handleTakePhoto}>
            <Text style={styles.buttonText}>{t('take_photo')}</Text>
          </TouchableOpacity>
          {imageUri && (
            <Image source={{ uri: imageUri }} style={styles.image} />
          )}
          <TouchableOpacity style={styles.button} onPress={handleSaveViolation}>
            <Text style={styles.buttonText}>{t('save_violation')}</Text>
          </TouchableOpacity>
          <Text style={styles.listTitle}>{t('saved_violations')}</Text>
        </View>
      }
    />
  );
}

const getStyles = (theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.background,
      padding: 20,
    },
    text: {
      color: theme.text,
      fontSize: 24,
      textAlign: 'center',
      marginBottom: 20,
    },
    input: {
      borderWidth: 1,
      borderColor: theme.text,
      color: theme.text,
      padding: 10,
      borderRadius: 5,
      marginBottom: 15,
      minHeight: 100,
    },
    image: {
      width: '100%',
      height: 200,
      borderRadius: 10,
      marginVertical: 15,
    },
    listTitle: {
      color: theme.text,
      fontSize: 20,
      textAlign: 'center',
      marginTop: 20,
      marginBottom: 10,
      fontWeight: 'bold',
    },
    violationsList: {
      marginTop: 10,
    },
    violationItem: {
      backgroundColor: theme.buttonBackground,
      padding: 15,
      borderRadius: 10,
      marginBottom: 10,
    },
    violationDescription: {
      color: theme.buttonText,
      fontSize: 16,
      fontWeight: 'bold',
      marginBottom: 5,
    },
    violationImage: {
      width: '100%',
      height: 150,
      borderRadius: 8,
      marginVertical: 10,
    },
    violationDate: {
      color: theme.buttonText,
      fontSize: 14,
      marginTop: 5,
    },
    violationLocation: {
      color: theme.buttonText,
      fontSize: 14,
    },
    button: {
      backgroundColor: theme.buttonBackground,
      padding: 15,
      borderRadius: 5,
      alignItems: 'center',
      marginVertical: 10,
    },
    buttonText: {
      color: theme.buttonText,
      fontSize: 18,
      fontWeight: 'bold',
    },
  });
