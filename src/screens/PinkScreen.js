import React from 'react';
import { View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Header from '../components/Header';
import WeatherWidget from '../components/WeatherWidget';

const PinkScreen = () => {
  const navigation = useNavigation();

  return (
    <View style={{ flex: 1, backgroundColor: 'pink' }}>
      <Header title="Pink Screen" navigation={navigation} />
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <WeatherWidget city="Chandigarh"/>
      </View>
    </View>
  );
};

export default PinkScreen;