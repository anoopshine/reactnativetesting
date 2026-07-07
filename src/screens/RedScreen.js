import React from 'react';
import { View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Header from '../components/Header';
import WeatherWidget from '../components/WeatherWidget';

const RedScreen = () => {
  const navigation = useNavigation();

  return (
    <View style={{ flex: 1, backgroundColor: 'red' }}>
      <Header title="Red Screen" navigation={navigation} />
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <WeatherWidget city="Mohali" />
      </View>
    </View>
  );
};

export default RedScreen;