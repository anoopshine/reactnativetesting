import React from 'react';
import { View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Header from '../components/Header';
import WeatherWidget from '../components/WeatherWidget';

const BlueScreen = () => {
  const navigation = useNavigation();

  return (
    <View style={{ flex: 1, backgroundColor: 'blue' }}>
      <Header title="Blue Screen" navigation={navigation} />
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <WeatherWidget city="New York" />
      </View>
    </View>
  );
};

export default BlueScreen;