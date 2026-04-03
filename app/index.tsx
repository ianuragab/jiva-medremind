import { Ionicons } from '@expo/vector-icons'
import { useRouter } from 'expo-router'
import { useEffect, useRef } from 'react'
import { Animated, StyleSheet, Text, View } from 'react-native'

const SplashScreen = () => {
  const router = useRouter()
  const fadeAnim = useRef(new Animated.Value(0)).current
  const scaleAnim = useRef(new Animated.Value(0.5)).current

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 10,
        friction: 5,
        useNativeDriver: true
      })
    ]).start()

    const timer = setTimeout(() => {
      router.replace('/auth')
    }, 2000)

    return () => clearTimeout(timer)
  }, [])

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.iconContainer, { opacity: fadeAnim, transform: [{ scale: scaleAnim }] }]}>
      <Ionicons name="medical" size={100} color="white" />
      <Text style={styles.appName}>Jiva MedRemind</Text>
      </Animated.View>
    </View >
  )
}

export default SplashScreen

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#4caf50'
  },
  iconContainer: {
    alignItems: 'center',
  }, 
  appName: {
    color: '#fff',
    fontSize: 32,
    marginTop: 20,
    fontWeight: 'bold',
    letterSpacing: 1
  }
})