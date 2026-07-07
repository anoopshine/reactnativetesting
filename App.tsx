import React from 'react'
import { SafeAreaProvider } from 'react-native-safe-area-context';
import ColorNavigation from './src/navigation/ColorNavigation';

const App = () => {
  return (
    <SafeAreaProvider>
      <ColorNavigation />
    </SafeAreaProvider>
  )
}
export default App
