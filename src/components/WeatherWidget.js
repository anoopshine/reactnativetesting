import React, { useEffect, useState } from 'react';
import { View, Text, ActivityIndicator, Image, StyleSheet } from 'react-native';
import { DEFAULT_CITY, fetchWeather as fetchWeatherData, getWeatherIconUrl } from '../config/weather';

const WeatherWidget = ({ city = DEFAULT_CITY }) => {
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    const loadWeather = async () => {
      try {
        const data = await fetchWeatherData(city);

        if (isMounted) {
          setWeather(data);
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadWeather();

    return () => {
      isMounted = false;
    };
  }, [city]);

  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator color="#fff" />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.container}>
        <Text style={styles.error}>Unable to load weather: {error}</Text>
      </View>
    );
  }

  const icon = weather?.weather?.[0]?.icon;

  return (
    <View style={styles.container}>
      <Text style={styles.city}>{weather.name}</Text>
      {icon ? (
        <Image
          style={styles.icon}
          source={{ uri: getWeatherIconUrl(icon) }}
        />
      ) : null}
      <Text style={styles.temp}>{Math.round(weather.main.temp)}°C</Text>
      <Text style={styles.description}>{weather.weather?.[0]?.description}</Text>
    </View>
  );
};

export default WeatherWidget;

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
  },
  city: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
  },
  icon: {
    width: 80,
    height: 80,
  },
  temp: {
    color: '#fff',
    fontSize: 36,
    fontWeight: '600',
  },
  description: {
    color: '#fff',
    fontSize: 16,
    textTransform: 'capitalize',
  },
  error: {
    color: '#fff',
    textAlign: 'center',
  },
});
