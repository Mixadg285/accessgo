import React, { useState } from 'react';
import { StyleSheet, TouchableOpacity, View, useColorScheme, TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Link } from 'expo-router';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Image } from 'expo-image';

export default function RoutePlanningScreen() {
  const isDark = useColorScheme() === 'dark';
  const [routeFound, setRouteFound] = useState(false);

  // States to capture interactive simulated input values
  const [startStation, setStartStation] = useState('');
  const [endStation, setEndStation] = useState('');

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title" style={styles.title}>Route Planning</ThemedText>
      
      {/* Interactive Search Input Simulation */}
      <View style={[styles.inputBox, { backgroundColor: isDark ? '#1E1E1E' : '#F0F4F8' }]}>
        
        {/* Starting Station */}
        <View style={styles.inputRow}>
          <Ionicons name="radio-button-on" size={20} color="#4A90E2" />
          <TextInput
            style={[styles.inputField, { color: isDark ? '#FFFFFF' : '#000000' }]}
            value={startStation}
            onChangeText={setStartStation}
            placeholder="Enter starting station..."
            placeholderTextColor={isDark ? '#8E8E93' : '#A4B8D1'}
            clearButtonMode="while-editing"
          />
        </View>
        
        {/* Connected Visual Routing Line */}
        <View style={styles.lineConnector} />
        
        {/* Destination Station */}
        <View style={styles.inputRow}>
          <Ionicons name="location" size={20} color="#FF3B30" />
          <TextInput
            style={[styles.inputField, { color: isDark ? '#FFFFFF' : '#000000' }]}
            value={endStation}
            onChangeText={setEndStation}
            placeholder="Enter destination..."
            placeholderTextColor={isDark ? '#8E8E93' : '#A4B8D1'}
            clearButtonMode="while-editing"
          />
        </View>
      </View>

      {!routeFound ? (
        <TouchableOpacity style={styles.primaryButton} onPress={() => setRouteFound(true)}>
          <ThemedText style={styles.buttonText}>Find Accessible Route</ThemedText>
        </TouchableOpacity>
      ) : (
        <View style={styles.resultsContainer}>
          <ThemedText type="subtitle" style={styles.resultHeader}>Accessible Route Found</ThemedText>
          
          <View style={[styles.routeCard, { backgroundColor: isDark ? '#2A2A2A' : '#E5F1F8' }]}>
            <View style={styles.routeStep}>
              <Ionicons name="subway" size={24} color="#4A90E2" />
              <View style={styles.stepDetails}>
                <ThemedText type="defaultSemiBold">LRT Kelana Jaya Line</ThemedText>
                <ThemedText style={styles.dimText}>Platform 1 • Step-free boarding</ThemedText>
              </View>
            </View>
            <View style={styles.routeStep}>
              <Ionicons name="arrow-down" size={20} color="#8E8E93" style={{ marginLeft: 2 }} />
            </View>
            <View style={styles.routeStep}>
              <Ionicons name="checkmark-circle" size={24} color="#34C759" />
              <View style={styles.stepDetails}>
                <ThemedText type="defaultSemiBold">Arrive at {endStation || 'Destination'}</ThemedText>
                <ThemedText style={styles.dimText}>Lifts fully operational</ThemedText>
              </View>
            </View>
          </View>

          <Link href="/navigation" asChild>
            <TouchableOpacity style={[styles.primaryButton, { backgroundColor: '#34C759' }]}>
              <ThemedText style={styles.buttonText}>Start Journey</ThemedText>
              <Ionicons name="arrow-forward" size={20} color="#FFF" />
            </TouchableOpacity>
          </Link>
        </View>
      )}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 60 },
  title: { marginBottom: 24 },
  inputBox: { padding: 16, borderRadius: 16, gap: 4, marginBottom: 20 },
  inputRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  /* Formatted TextInput field style rule */
  inputField: { 
    flex: 1, 
    fontSize: 16, 
    fontWeight: '500',
    paddingVertical: 4
  },
  lineConnector: { width: 2, height: 20, backgroundColor: '#8E8E93', marginLeft: 9 },
  primaryButton: { 
    backgroundColor: '#4A90E2', padding: 16, borderRadius: 16, 
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, marginTop: 10 
  },
  buttonText: { color: '#FFF', fontSize: 16, fontWeight: 'bold' },
  resultsContainer: { marginTop: 10, gap: 16 },
  resultHeader: { fontSize: 18 },
  routeCard: { padding: 16, borderRadius: 16, gap: 8 },
  routeStep: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  stepDetails: { flex: 1 },
  dimText: { opacity: 0.6, fontSize: 13, marginTop: 2 }
});