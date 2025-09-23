import React, { useContext, useState, useEffect } from 'react';
import { View, StyleSheet, Text, ActivityIndicator } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import { useTranslation } from 'react-i18next';
import { ThemeContext } from '../context/ThemeContext';
import { themes } from '../theme/theme';
import { fetchViolations } from '../services/api';
import { Violation } from '../types/violation.d';


export default function MapScreen() {
  const { t } = useTranslation();
  const { theme } = useContext(ThemeContext);
  const currentTheme = themes[theme] || themes.white; 
  const styles = getStyles(currentTheme);
  const [violations, setViolations] = useState([]);
  const [initialRegion, setInitialRegion] = useState(null);

  useEffect(() => {
    const loadViolations = async () => {
      try {
        const fetchedViolations: Violation[] = await fetchViolations();
        setViolations(fetchedViolations);
        if (fetchedViolations.length > 0) {
          setInitialRegion({
            latitude: fetchedViolations[0].latitude,
            longitude: fetchedViolations[0].longitude,
            latitudeDelta: 0.05,
            longitudeDelta: 0.05,
          });
        }
      } catch (err) {
        console.log('Error fetching violations from backend:', err);
      }
    };
    loadViolations();
  }, []);

  return (
    <View style={styles.container}>
      {initialRegion ? (
        <MapView style={styles.map} initialRegion={initialRegion}>
          {violations.map((violation) => (
            <Marker
              key={violation.id.toString()}
              coordinate={{
                latitude: violation.latitude,
                longitude: violation.longitude,
              }}
              title={violation.title}
              description={violation.description}
            />
          ))}
        </MapView>
      ) : (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={currentTheme.text}/>
          <Text style={styles.text}>{t('map_loading')}</Text>
        </View>
      )}
    </View>
  );
}

const getStyles = (theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
    },
    map: {
      flex: 1,
    },
    loadingContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: theme.background,
    },
    text: {
      color: theme.text,
      fontSize: 20,
    },
  });