import { StyleSheet, Text, View ,Pressable} from 'react-native'
import React from 'react'
import { useNavigation } from '@react-navigation/native'




const HomeScreen = () => {
  const navigation = useNavigation()


  return (
    <View style={styles.container}>
      <View style={styles.topContainer}>
        <Pressable style={styles.redBox} onPress={() => navigation.navigate('Red')}>
            <Text style={{color:'white',alignSelf:'center'}}>Red</Text>
        </Pressable>
        <Pressable style={styles.pinkBox} onPress={() => navigation.navigate('Pink')}>
            <Text style={{color:'white',alignSelf:'center'}}>Pink</Text>
        </Pressable>
      </View>
      <View style={styles.bottomContainer}>
        <Pressable style={styles.blueBox} onPress={() => navigation.navigate('Blue')}>
            <Text style={{color:'white',alignSelf:'center'}}>Blue</Text>
        </Pressable>
        <Pressable style={styles.greenBox} onPress={() => navigation.navigate('Green')}>
            <Text style={{color:'white',alignSelf:'center'}}>Green</Text>
        </Pressable>
      </View>
      </View>
    
  )
}

export default HomeScreen

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  topContainer: {
    flex: 1,
    flexDirection: 'row',

  },
  bottomContainer: {
    flex: 1,
    flexDirection: 'row',

  },
  redBox: {
    flex: 1,
    backgroundColor: 'red',
    justifyContent: 'center',
  },
  pinkBox: {
    flex: 1,
    backgroundColor: 'pink',
    justifyContent: 'center',
  },
  blueBox: {
    flex: 1,
    backgroundColor: 'blue',
    justifyContent: 'center',
  },
  greenBox: {
    flex: 1,
    backgroundColor: 'green',
    justifyContent: 'center',
  },
})