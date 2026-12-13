import React from 'react';
import { StyleSheet, TouchableOpacity, View, useColorScheme } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Link } from 'expo-router';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { FontAwesome } from '@expo/vector-icons';
import { Image } from 'expo-image';
import MapView, { PROVIDER_GOOGLE } from '@/components/map-view';
import { markers } from "@/constants/markers"


export default function NavigationScreen() {
  const isDark = useColorScheme() === 'dark';

  const initialRegion = {
  latitude: 3.0738,    // Shah Alam, Selangor
  longitude: 101.5183, 
  latitudeDelta: 0.0922,
  longitudeDelta: 0.0421,
};

  return (
    <ThemedView style={styles.container}>
      {/* Mock Map / Visual Header */}
       <View style={styles.container}>
      <MapView style={StyleSheet.absoluteFill} 
      provider = {PROVIDER_GOOGLE}
      initialRegion={initialRegion}
      showsUserLocation={true}
      showsMyLocationButton={true}
      showsIndoorLevelPicker
      showsBuildings
      showsIndoors={true}
       />
    </View>

      <View style={styles.instructionContainer}>
        <ThemedText type="subtitle">Current Direction</ThemedText>
        <View style={styles.directionRow}>
          <FontAwesome name="arrow-up" size={36} color="#34C759" />
          <View style={{ flex: 1 }}>
            <ThemedText type="defaultSemiBold" style={{ fontSize: 18 }}>Head towards Lift A</ThemedText>
            <ThemedText style={{ opacity: 0.7 }}>Move 50 meters down Concourse Level</ThemedText>
          </View>
        </View>
      </View>

      {/* Button to jump to Scene 3 */}
      <Link href="/alternative" asChild>
        <TouchableOpacity style={styles.simulateButton}>
          <ThemedText style={styles.btnText}>Next</ThemedText>
          
        </TouchableOpacity>
      </Link>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 60 },
  mockMap: { height: 250, borderRadius: 24, justifyContent: 'center', alignItems: 'center', gap: 12, marginBottom: 24 },
  mapText: { fontWeight: '600', opacity: 0.8 },
  map: {
    width: '100%',
    height: '100%',
  },
  instructionContainer: { flex: 1, gap: 16 },
  directionRow: { flexDirection: 'row', alignItems: 'center', gap: 16, marginTop: 8 },
  simulateButton: { 
    backgroundColor: '#FF9500', padding: 18, borderRadius: 16, 
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, marginBottom: 20 
  },
  btnText: { color: '#FFF', fontWeight: 'bold', fontSize: 15 }
});