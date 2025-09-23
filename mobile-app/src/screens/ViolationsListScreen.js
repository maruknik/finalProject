import React, { useEffect, useState, useContext } from 'react';
import { View, Text, FlatList, Image, StyleSheet, Alert } from 'react-native';
import { ThemeContext } from '../context/ThemeContext';
import { themes } from '../theme/theme';
import { useTranslation } from 'react-i18next';
import { useRoute } from '@react-navigation/native';
import { fetchViolations, deleteViolation, fetchViolationsByDate } from '../services/api';
import { Violation } from '../types/violation.d';

export default function ViolationsListScreen() {
  const [violations, setViolations] = useState([]);
  const { theme } = useContext(ThemeContext);
  const currentTheme = themes[theme] || themes.white; 
  const { t } = useTranslation();
  const styles = getStyles(currentTheme);
  const route = useRoute();
  const { date } = route.params || {}; 

  useEffect(() => {
    const loadViolations = async () => {
      try {
        let data: Violation[];
        if (date) {
          data = await fetchViolationsByDate(date);
          console.log(`📦 Отримано порушення за ${date} з бекенду:`, data);
        } else {
          data = await fetchViolations();
          console.log('📦 Отримано усі порушення з бекенду:', data);
        }
        setViolations(data);
      } catch (error) {
        console.error('❌ Помилка при завантаженні порушень з бекенду:', error);
        Alert.alert('Помилка', 'Не вдалося завантажити порушення з сервера.');
      }
    };

    loadViolations();
  }, [date]); 

  const handleDelete = (id: string) => {
    Alert.alert(
      t('confirm_delete_title') || 'Підтвердження',
      t('confirm_delete_message') || 'Ви впевнені, що хочете видалити це порушення?',
      [
        { text: t('cancel') || 'Скасувати', style: 'cancel' },
        {
          text: t('delete') || 'Видалити',
          style: 'destructive',
          onPress: async () => {
            try {
              await deleteViolation(id);
              setViolations((prev) => prev.filter((v) => v.id !== id));
              console.log('🗑️ Видалено порушення ID:', id);
            } catch (err) {
              console.error('❌ Помилка видалення:', err);
              Alert.alert('Помилка', 'Не вдалося видалити порушення.');
            }
          },
        },
      ]
    );
  };
  
  const renderItem = ({ item }: { item: Violation }) => (
    <View style={styles.item}>
      <Image source={{ uri: item.photoUrl }} style={styles.image} />
      <View style={styles.textContainer}>
        <Text style={styles.title}>{item.title}</Text>
        {item.description && <Text style={styles.description}>{item.description}</Text>}
        {item.latitude && item.longitude && (
          <Text style={styles.meta}>
            📍 {item.latitude.toFixed(5)}, {item.longitude.toFixed(5)}
          </Text>
        )}
        <Text style={styles.meta}>
          🕒 {new Date(item.createdAt).toLocaleString()}
        </Text>
        
        <View style={styles.deleteButton}>
          <Text style={styles.deleteButtonText} onPress={() => handleDelete(item.id)}>
            🗑️ {t('delete') || 'ВИДАЛИТИ'}
          </Text>
        </View>
      </View>
    </View>
  );
  

  return (
    <View style={styles.container}>
      <Text style={styles.header}>{date ? `${t('violations_on')} ${date}` : '📋 Усі правопорушення'}</Text>
      <FlatList
        data={violations}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
      />
    </View>
  );
}

const getStyles = (theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.background,
      padding: 10,
    },
    header: {
      fontSize: 22,
      color: theme.text,
      textAlign: 'center',
      marginBottom: 10,
    },
    list: {
      paddingBottom: 20,
    },
    item: {
      backgroundColor: theme.buttonBackground,
      borderRadius: 8,
      padding: 10,
      marginBottom: 15,
      shadowColor: theme.text,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.2,
      shadowRadius: 3,
      elevation: 4,
    },
    image: {
      width: '100%',
      height: 200,
      borderRadius: 6,
    },
    textContainer: {
      marginTop: 10,
    },
    title: {
      fontSize: 18,
      fontWeight: 'bold',
      color: theme.buttonText,
    },
    description: {
      fontSize: 16,
      color: theme.buttonText,
      marginVertical: 5,
    },
    meta: {
      fontSize: 14,
      color: theme.buttonText,
    },
    deleteButton: {
      marginTop: 10,
      padding: 10,
      borderRadius: 5,
      backgroundColor: '#DC3545',
      alignItems: 'center',
    },
    deleteButtonText: {
      color: theme.buttonText,
      fontWeight: 'bold',
      fontSize: 16,
    },    
  });
