import React from 'react';
import { View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Header from '../components/Header';
import WeatherWidget from '../components/WeatherWidget';

const GreenScreen = () => {
  const navigation = useNavigation();

  return (
    <View style={{ flex: 1, backgroundColor: 'green' }}>
      <Header title="Green Screen" navigation={navigation} />
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <WeatherWidget />
      </View>
    </View>
  );
};

export default GreenScreen;