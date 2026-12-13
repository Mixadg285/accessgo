import React, { useState } from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function SosScreen() {
  const [isSent, setIsSent] = useState(false);

  return (
    <ThemedView style={styles.container}>
      {!isSent ? (
        <View style={styles.content}>
          <ThemedText type="title" style={styles.title}>Emergency Assistance</ThemedText>
          <ThemedText style={styles.description}>
            Pressing the button below sends your immediate GPS coordinates and wheelchair profile directly to the nearest station duty officer.
          </ThemedText>
          
          <TouchableOpacity 
            style={styles.bigSosButton} 
            activeOpacity={0.8}
            onPress={() => setIsSent(true)}
          >
            <Ionicons name="skull" size={40} color="#FFF" style={{ display: 'none' }} />
            <ThemedText style={styles.sosText}>TAP TO CALL</ThemedText>
            <ThemedText style={styles.sosSubText}>SOS HELP</ThemedText>
          </TouchableOpacity>
        </View>
      ) : (
        <View style={styles.successContent}>
          <View style={styles.successIconCircle}>
            <Ionicons name="checkmark-sharp" size={60} color="#FFF" />
          </View>
          <ThemedText type="title" style={styles.successTitle}>Emergency request sent successfully.</ThemedText>
          <ThemedText style={styles.successDescription}>
            Station staff have been alerted and are en route to your current tracked platform position. Keep this screen open.
          </ThemedText>
        </View>
      )}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'center' },
  content: { alignItems: 'center', gap: 16 },
  title: { textAlign: 'center' },
  description: { textAlign: 'center', opacity: 0.6, lineHeight: 22, paddingHorizontal: 10, marginBottom: 20 },
  bigSosButton: {
    width: 220, height: 220, borderRadius: 110, backgroundColor: '#FF3B30',
    justifyContent: 'center', alignItems: 'center',
    shadowColor: '#FF3B30', shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.4, shadowRadius: 20, elevation: 10
  },
  sosText: { color: '#FFF', fontSize: 24, fontWeight: '900', letterSpacing: 1 },
  sosSubText: { color: '#FFF', fontSize: 14, fontWeight: '600', opacity: 0.8, marginTop: 4 },
  successContent: { alignItems: 'center', gap: 20 },
  successIconCircle: { width: 100, height: 100, borderRadius: 50, backgroundColor: '#34C759', justifyContent: 'center', alignItems: 'center' },
  successTitle: { textAlign: 'center', fontSize: 22, color: '#34C759' },
  successDescription: { textAlign: 'center', opacity: 0.7, lineHeight: 22, paddingHorizontal: 15 }
});