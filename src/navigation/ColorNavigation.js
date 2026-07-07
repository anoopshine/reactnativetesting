import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomeScreen from '../screens/HomeScreen';
import RedScreen from '../screens/RedScreen';
import BlueScreen from '../screens/BlueScreen';
import GreenScreen from '../screens/GreenScreen';
import PinkScreen from '../screens/PinkScreen';
const Stack = createNativeStackNavigator();

export default function ColorNavigation() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{
        headerShown: false,
      }}>
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Red" component={RedScreen} />
        <Stack.Screen name="Blue" component={BlueScreen} />
        <Stack.Screen name="Green" component={GreenScreen} />
        <Stack.Screen name="Pink" component={PinkScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}