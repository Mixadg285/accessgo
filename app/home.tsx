import React from 'react';
import { StyleSheet, View, useColorScheme } from 'react-native';
import { FontAwesome5 } from '@expo/vector-icons';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Image } from 'expo-image';

export default function HomeLogoScreen() {
  const isDark = useColorScheme() === 'dark';

  return (
    <View style={styles.container}>
              
              <View>
                <Image source = {require("../assets/images/logoacc.png")} style ={styles.logoImage} />
              </View>
              <View>
                <ThemedText type="defaultSemiBold" style={styles.overline}>YOUR Travel Buddy</ThemedText>
              </View>
            </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  heroIconCircle: {
    width: 140,
    height: 140,
    borderRadius: 70,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
    shadowColor: '#007AFF',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 4,
  },
  brandTitle: {
    fontSize: 50,
    fontWeight: '900',
    letterSpacing: 6,
    textAlign: 'center',
  },
    logoImage :{
    width: 400,
    height: 400,
    bottom: 40,
    right: 30,
    

  },
   overline: {
    fontSize: 9,
    letterSpacing: 0.2,
    color: '#d9e0e7',
    textTransform: 'uppercase',
    marginBottom: 4,
    bottom: 210,
  },
});