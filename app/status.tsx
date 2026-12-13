import React from 'react';
import { StyleSheet, View, useColorScheme } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function StatusScreen() {
  const isDark = useColorScheme() === 'dark';

  const facilities = [
    { name: 'Lift A', status: 'Unavailable', available: false },
    { name: 'Lift C', status: 'Available', available: true },
    { name: 'Ramp Access', status: 'Available', available: true },
    { name: 'Accessible Toilet', status: 'Available', available: true },
  ];

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title" style={styles.title}>Accessibility Status</ThemedText>
      <ThemedText style={styles.infoText}>
        Live facility data verified by Ampang Park Accessibility Control Center.
      </ThemedText>

      <View style={styles.listContainer}>
        {facilities.map((item, index) => (
          <View 
            key={index} 
            style={[
              styles.statusRow, 
              { backgroundColor: isDark ? '#1E1E1E' : '#F9F9F9', borderColor: isDark ? '#333' : '#EAEAEA' }
            ]}
          >
            <ThemedText type="defaultSemiBold" style={styles.facilityName}>{item.name}</ThemedText>
            <View style={[styles.badge, { backgroundColor: item.available ? '#E8F5E9' : '#FFEBEE' }]}>
              <Ionicons 
                name={item.available ? 'checkmark-circle' : 'close-circle'} 
                size={16} 
                color={item.available ? '#2E7D32' : '#C62828'} 
              />
              <ThemedText style={[styles.badgeText, { color: item.available ? '#2E7D32' : '#C62828' }]}>
                {item.status}
              </ThemedText>
            </View>
          </View>
        ))}
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 60 },
  title: { marginBottom: 8 },
  infoText: { opacity: 0.6, marginBottom: 24, fontSize: 14, lineHeight: 20 },
  listContainer: { gap: 12 },
  statusRow: { 
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', 
    padding: 18, borderRadius: 16, borderWidth: 1 
  },
  facilityName: { fontSize: 16 },
  badge: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingVertical: 6, paddingHorizontal: 12, borderRadius: 20 },
  badgeText: { fontSize: 13, fontWeight: 'bold' }
});