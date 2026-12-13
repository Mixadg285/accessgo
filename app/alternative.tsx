import React from 'react';
import { StyleSheet, TouchableOpacity, View, useColorScheme } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Link } from 'expo-router';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function AlternativeScreen() {
  const isDark = useColorScheme() === 'dark';

  return (
    <ThemedView style={styles.container}>
      {/* System Warning Popup Card */}
      <View style={styles.alertBanner}>
        <Ionicons name="warning" size={28} color="#FFFFFF" />
        <View style={{ flex: 1 }}>
          <ThemedText style={styles.alertTitle}>Accessibility Alert Received</ThemedText>
          <ThemedText style={styles.alertMessage}>
            "Attention: Lift A is currently under maintenance." — Control Center
          </ThemedText>
        </View>
      </View>

      <ThemedText type="subtitle" style={{ marginTop: 10 }}>Recalculated Recommendation</ThemedText>
      
      <View style={[styles.recCard, { backgroundColor: isDark ? '#1E1E1E' : '#FFF4E5', borderColor: '#FF9500', borderWidth: 1 }]}>
        <ThemedText type="defaultSemiBold" style={{ color: '#FF9500' }}>Alternative Route Auto-Generated</ThemedText>
        <ThemedText style={{ marginTop: 8, opacity: 0.8 }}>
          Bypass Lift C. Instead, continue straight for 30m and take **Ramp Access B** to reach the main transit platforms safely.
        </ThemedText>
      </View>

      <View style={{ flex: 1 }} />

      {/* Button to proceed to Check Status Screen */}
      <Link href="/status" asChild>
        <TouchableOpacity style={styles.actionButton}>
          <ThemedText style={styles.btnText}>Check Current Facility Status </ThemedText>
          <Ionicons name="list" size={20} color="#FFF" />
        </TouchableOpacity>
      </Link>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 60, gap: 16 },
  alertBanner: { 
    backgroundColor: '#FF3B30', padding: 18, borderRadius: 16, 
    flexDirection: 'row', alignItems: 'flex-start', gap: 14 
  },
  alertTitle: { color: '#FFF', fontWeight: 'bold', fontSize: 16 },
  alertMessage: { color: '#FFF', fontSize: 14, opacity: 0.9, marginTop: 4 },
  recCard: { padding: 18, borderRadius: 16 },
  actionButton: { 
    backgroundColor: '#AF52DE', padding: 18, borderRadius: 16, 
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, marginBottom: 20 
  },
  btnText: { color: '#FFF', fontWeight: 'bold' }
});