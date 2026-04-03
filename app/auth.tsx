import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useState } from 'react';
import { Dimensions, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const { width, height } = Dimensions.get('window');

const AuthScreen = () => {
  const [hasBiometrics, setHasBiometrics] = useState(false)
  const [isAuthenticating, setIsAuthenticating] = useState(false)
  const [error, setError] = useState<string | null>(null)

  return (
    <LinearGradient colors={['#4caf50', '#2e7d32']} style={styles.container}>
      <View style={styles.content}>
        <View style={styles.iconContainer}>
          <Ionicons name='medical' size={80} color='white' />
        </View>
        <Text style={styles.title}>Jiva MedRemind</Text>
        <Text style={styles.subtitle}>Your Personal Medcation Reminder</Text>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Welcome Back!</Text>

          <Text style={styles.cardSubtitle}>
            {hasBiometrics ? "Use face ID/TouchID or PIN to access your medications" : "Enter your PIN to access your medications"}
          </Text>

          <TouchableOpacity style={[styles.button, isAuthenticating && styles.buttonDisabled]}
          disabled={isAuthenticating}>
            <Ionicons style={styles.buttonIcon} name={hasBiometrics ? "finger-print-outline" : "keypad-outline"} size={24} color='white' />

            <Text style={styles.buttonText}>
              {isAuthenticating ? 'Verifying...' : hasBiometrics ? 'Use Biometrics' : 'Enter PIN'}
            </Text>
          </TouchableOpacity>

          {error && <View style={styles.errorContainer}>
            <Ionicons name="alert-circle" size={20} color="#f44336" />
            <Text style={styles.errorText}>{error}</Text>
          </View>}
        </View>
      </View>
    </LinearGradient>
  )
}

export default AuthScreen

const styles = StyleSheet.create({
  container: {
    flex: 1
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20
  },
  iconContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20
  },
  title: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
    textShadowColor: 'rgba(0, 0, 0, 0.2)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3
  },
  subtitle: {
    color: '#ffffffe6',
    fontSize: 18,
    marginBottom: 40,
    textAlign: 'center',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 20,
    width: width - 40,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  cardTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
    textAlign: 'center'
  },
  cardSubtitle: {
    fontSize: 16,
    marginBottom: 30,
    color: '#666',
    textAlign: 'center'
  },
  button: {
    width: '100%',
    backgroundColor: '#4caf50',
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 12,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 10
  },
  buttonDisabled: {
    opacity: 0.7
  },
  buttonText: {
    fontSize: 16,
    color: '#fff',
    fontWeight: 'bold'
  },
  buttonIcon: {
    marginRight: 10
  },
  errorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 20,
    borderRadius: 8,
    backgroundColor: '#ffebee',
    padding: 10,
  },
  errorText: {
    color: '#f44336',
    marginLeft: 8,
    fontSize: 14
  }
})