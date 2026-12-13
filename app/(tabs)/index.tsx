import React from 'react';
import { StyleSheet, TouchableOpacity, View, ScrollView, useColorScheme } from 'react-native';
import { Ionicons, FontAwesome5 } from '@expo/vector-icons';
import { Link } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import MapView, { PROVIDER_GOOGLE } from '@/components/map-view';

export default function HomeScreen() {
  const isDark = useColorScheme() === 'dark';
const initialRegion = {
  latitude: 3.0738,    // Shah Alam, Selangor
  longitude: 101.5183, 
  latitudeDelta: 0.0922,
  longitudeDelta: 0.0421,
};
  return (
    <SafeAreaView style={[styles.safeArea, ]}>
      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        
        {/* --- Header Section --- */}
        <View style={styles.headerRow}>
          <View style={styles.profileContainer}>
            <View style={styles.avatarBubble}>
              <ThemedText style={styles.avatarText}>AY</ThemedText>
            </View>
            <View style={styles.greetingContainer}>
              <ThemedText style={styles.greetingSub}>Good evening,</ThemedText>
              <ThemedText style={styles.profileName}>Aisyah</ThemedText>
            </View>
          </View>
          
          <TouchableOpacity style={[styles.notificationButton, { backgroundColor: isDark ? '#1E293B' : '#FFFFFF' }]}>
            <Ionicons name="notifications-outline" size={22} color={isDark ? '#FFFFFF' : '#333333'} />
            <View style={styles.notificationBadge} />
          </TouchableOpacity>
        </View>

        {/* --- Plan Accessible Trip Card --- */}
        <View style={styles.tripCard}>
          <View style={styles.tripCardHeader}>
            <Ionicons name="git-branch-outline" size={16} color="#FFFFFF" style={styles.tripIconRotated} />
            <ThemedText style={styles.tripCardTitle}>PLAN AN ACCESSIBLE TRIP</ThemedText>
          </View>
          
          <View style={styles.innerInputBox}>
            <View style={styles.inputRow}>
              <View style={styles.blueDotIndicator} />
              <ThemedText style={styles.inputTextValue}>KL Sentral</ThemedText>
            </View>
            
            <View style={styles.lineDivider} />
            
            <View style={styles.inputRow}>
              <Ionicons name="location-outline" size={18} color="#A3C6E8" />
              <ThemedText style={styles.inputPlaceholderText}>Where to?</ThemedText>
            </View>
          </View>

          <Link href="/route-planning" asChild>
            <TouchableOpacity style={styles.findRouteButton} activeOpacity={0.9}>
              <Ionicons name="search" size={18} color="#0B63A4" />
              <ThemedText style={styles.findRouteButtonText}>Find accessible route</ThemedText>
            </TouchableOpacity>
          </Link>
        </View>

        {/* --- Get Around Heading --- */}
        

        <View style={[styles.promoCard, { backgroundColor: isDark ? '#16222F' : '#FFFFFF' }]}>
          <View style={styles.promoLeftColumn}>
            <View style={[styles.iconWrapper, { backgroundColor: '#EBF3FC' }]}>
                <Ionicons name="navigate-sharp" size={22} color="#0B63A4" />
              </View>
            <ThemedText style={styles.promoTitle}>Navigate Yourself</ThemedText>
            <ThemedText style={styles.promoSubtitle}>
              View your live location on the interactive map, explore transit routes, and track your journey in real time.
            </ThemedText>
            
            <Link href="/navigation" asChild>
              <TouchableOpacity style={styles.findBuddyLinkRow}>
                <ThemedText style={styles.findBuddyLinkText}>Navigate</ThemedText>
                <Ionicons name="arrow-forward" size={16} color="#FFFF" style={styles.linkArrow} />
              </TouchableOpacity>
            </Link>
          </View>
        </View>

        <View style={[styles.promoCard, { backgroundColor: isDark ? '#16222F' : '#FFFFFF' }]}>
          <View style={styles.promoLeftColumn}>
            <View style={[styles.iconWrapper, { backgroundColor: '#E8F7EE' }]}>
                <FontAwesome5 name="wheelchair" size={18} color="#28A745" />
              </View>
            <ThemedText style={styles.promoTitle}>Accessiblity Status</ThemedText>
            <ThemedText style={styles.promoSubtitle}>
             Stay informed with live updates on station accessibility and facility statuses.
            </ThemedText>
            
            <Link href="/status" asChild>
              <TouchableOpacity style={styles.findBuddyLinkRow}>
                <ThemedText style={styles.findBuddyLinkText}>Status</ThemedText>
                <Ionicons name="arrow-forward" size={16} color="#FFFF" style={styles.linkArrow} />
              </TouchableOpacity>
            </Link>
          </View>
        </View>

        {/* --- Travel With A Buddy Custom Promo Card --- */}
        <View style={[styles.promoCard, { backgroundColor: isDark ? '#16222F' : '#FFFFFF' }]}>
          <View style={styles.promoLeftColumn}>
            <View style={[styles.iconWrapper, { backgroundColor: '#FFF4E6' }]}>
                <Ionicons name="people-outline" size={22} color="#FD7E14" />
              </View>
            <ThemedText style={styles.promoTitle}>Travel with a buddy</ThemedText>
            <ThemedText style={styles.promoSubtitle}>
              Hire a verified helper to guide you on public transport — from RM10/trip.
            </ThemedText>
            
            <Link href="/buddy" asChild>
              <TouchableOpacity style={styles.findBuddyLinkRow}>
                <ThemedText style={styles.findBuddyLinkText}>Find a buddy</ThemedText>
                <Ionicons name="arrow-forward" size={16} color="#FFFF" style={styles.linkArrow} />
              </TouchableOpacity>
            </Link>
          </View>

          {/* Graphical Stack Decoration Right Side */}
          <View style={styles.promoRightColumn}>
            
                <MapView style={styles.container} 
                provider = {PROVIDER_GOOGLE}
                initialRegion={initialRegion}
                showsUserLocation={true}
                showsMyLocationButton={true}
                showsIndoorLevelPicker
                showsBuildings
                showsIndoors={true}
                />
            
          
            <View style={[styles.decoratorAvatar, styles.avatarNH]}>
              <ThemedText style={styles.decoratorAvatarText}>NH</ThemedText>
            </View>
            <View style={[styles.decoratorAvatar, styles.avatarSA]}>
              <ThemedText style={styles.decoratorAvatarText2}>SA</ThemedText>
            </View>
            <View style={[styles.decoratorAvatar, styles.avatarDT]}>
              <ThemedText style={styles.decoratorAvatarText3}>DT</ThemedText>
            </View>
          </View>
        </View>

      </ScrollView>
    <View style  = {{
      right: 142,
      bottom: 20
    }}>
      <Link href="/sos" asChild>
        <TouchableOpacity style={styles.floatingSosButton} activeOpacity={0.85}>
          <View style={styles.sosInnerCircle}>
            <Ionicons name="alert-circle" size={20} color="#FFFFFF" />
          </View>
          <ThemedText style={styles.floatingSosText}>SOS</ThemedText>
        </TouchableOpacity>
      </Link>
      </View>
    </SafeAreaView>
    
      
      
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, borderRadius: 6 },
  safeArea: {
    flex: 1,
    backgroundColor: '#F5F7FA'
  },
  scrollContainer: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 100, // Cushion space avoiding elements clipping beneath floating SOS button
  },
  // Header Component Styling
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  profileContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarBubble: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#E0F2FE', // Soft pinkish layout background matching snapshot
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: '#0A5CA6',
    fontWeight: '700',
    fontSize: 18,
  },
  greetingContainer: {
    marginLeft: 12,
  },
  greetingSub: {
    fontSize: 13,
    color: '#16222F',
    opacity: 0.8,
  },
  profileName: {
    fontSize: 22,
    fontWeight: '800',
    color: '#1A202C',
  },
  notificationButton: {
    width: 44,
    height: 44,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },
  notificationBadge: {
    position: 'absolute',
    top: 11,
    right: 12,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#E53E3E',
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
  },
  // Trip planning main blue layout container card
  tripCard: {
    backgroundColor: '#1163A8', // High precision match to background royal blue layout color
    borderRadius: 24,
    padding: 16,
    marginBottom: 24,
  },
  tripCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
  },
  tripIconRotated: {
    transform: [{ rotate: '90deg' }],
    marginRight: 8,
  },
  tripCardTitle: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '800',
    letterSpacing: 0.4,
  },
  innerInputBox: {
    backgroundColor: 'rgba(255, 255, 255, 0.12)', // Subtle translucent box
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: 16,
    marginBottom: 14,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  blueDotIndicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#A3C6E8',
    marginRight: 12,
    marginLeft: 4,
  },
  inputTextValue: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  lineDivider: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    marginVertical: 12,
    marginLeft: 24,
  },
  inputPlaceholderText: {
    color: '#A3C6E8',
    fontSize: 15,
    fontWeight: '600',
    marginLeft: 8,
  },
  findRouteButton: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    height: 48,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  findRouteButtonText: {
    color: '#0B63A4',
    fontSize: 15,
    fontWeight: '800',
  },
  sectionHeading: {
    fontSize: 20,
    fontWeight: '800',
    marginBottom: 16,
    color: '#000000' 

  },
  // Bento configuration grid layout parameters
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 12,
    marginBottom: 20,
  },
  bentoCard: {
    width: '48%',
    borderRadius: 20,
    padding: 16,
    minHeight: 110,
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.02,
    shadowRadius: 6,
    elevation: 1,
   
  },
  iconWrapper: {
    width: 44,
    height: 44,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  bentoCardTitle: {
    fontSize: 14,
    fontWeight: '700',
    lineHeight: 18,
    color: '#1A202C',
  },
  badgeNewContainer: {
    position: 'absolute',
    top: 14,
    right: 14,
  },
  badgeNew: {
    backgroundColor: '#DE8A44',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  badgeNewText: {
    color: '#FFFFFF',
    fontSize: 9,
    fontWeight: '900',
  },
  // Bottom buddy promotional marketing block card rules
  promoCard: {
    borderRadius: 24,
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.02,
    shadowRadius: 10,
    elevation: 2,
    marginTop: 10
  },
  promoLeftColumn: {
    flex: 1.3,
    alignItems: 'flex-start',
  },
  serviceBadge: {
    backgroundColor: '#FFF4E6',
    borderWidth: 1,
    borderColor: '#FFE8CC',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    marginBottom: 8,
  },
  serviceBadgeText: {
    color: '#D97706',
    fontSize: 10,
    fontWeight: '800',
  },
  promoTitle: {
    fontSize: 18,
    fontWeight: '800',
    marginBottom: 6,
  },
  promoSubtitle: {
    fontSize: 12,
    color: '#718096',
    lineHeight: 16,
    marginBottom: 12,
  },
  findBuddyLinkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  findBuddyLinkText: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: '800',
  },
  linkArrow: {
    marginTop: 1,
  },
  promoRightColumn: {
    flex: 0.7,
    position: 'relative',
    backgroundColor: '#EBF3FC',
    marginRight: -20,
    marginTop: -20,
    marginBottom: -20,
    borderTopRightRadius: 24,
    borderBottomRightRadius: 24,
    borderWidth: 2
  },
  decoratorAvatar: {
    position: 'absolute',
    width: 38,
    height: 38,
    borderRadius: 19,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#000',
  },
  avatarNH: {
    backgroundColor: '#E2F8EB',
    top: 20,
    right: 25,
    zIndex: 3,
    
  },
  decoratorAvatarText: {
    color: '#1D6E43',
    fontSize: 11,
    fontWeight: '700',
  },
  avatarSA: {
    backgroundColor: '#F3E8FF',
    top: 55,
    right: 42,
    zIndex: 2,
  },
  decoratorAvatarText2: {
    color: '#6B21A8',
    fontSize: 11,
    fontWeight: '700',
  },
  avatarDT: {
    backgroundColor: '#E0F6F9',
    top: 80,
    right: 15,
    zIndex: 1,
  },
  decoratorAvatarText3: {
    color: '#167688',
    fontSize: 11,
    fontWeight: '700',
  },
  // Floating Action SOS layout element styling rules
  floatingSosButton: {
    position: 'absolute',
    bottom: 20,
    right: 5,
    backgroundColor: '#DC2626',
    width: 100,
    height: 58,
    borderRadius: 29,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#DC2626',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 6,
    zIndex: 999,
  },
  sosInnerCircle: {
    marginBottom: -2,
  },
  floatingSosText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 0.2,
  },
});