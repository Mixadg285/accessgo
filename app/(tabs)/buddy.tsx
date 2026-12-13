import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  ScrollView,
  TouchableOpacity,
  Platform,
  SafeAreaView,
  Alert
} from 'react-native';
import { Link } from 'expo-router';
import { Ionicons, FontAwesome5 } from '@expo/vector-icons';
import { ThemedText } from '@/components/themed-text';

// --- Types ---
interface Buddy {
  id: string;
  initials: string;
  name: string;
  isVerified: boolean;
  rating: number;
  trips: number;
  price: number;
  tags: string[];
  distance: number;
  avatarBgColor: string;
  avatarTextColor: string;
}

// --- Mock Data ---
const BUDDIES_DATA: Buddy[] = [
  {
    id: '1',
    initials: 'NH',
    name: 'Nurul Hana',
    isVerified: true,
    rating: 4.9,
    trips: 412,
    price: 15,
    tags: ['Wheelchair transfer', '3 languages'],
    distance: 0.8,
    avatarBgColor: '#E2F8EB',
    avatarTextColor: '#1D6E43',
  },
  {
    id: '2',
    initials: 'DT',
    name: 'Daniel Tan',
    isVerified: true,
    rating: 4.8,
    trips: 286,
    price: 12,
    tags: ['Wheelchair transfer', '2 languages'],
    distance: 1.2,
    avatarBgColor: '#E0F6F9',
    avatarTextColor: '#167688',
  },
  {
    id: '3',
    initials: 'AH',
    name: 'Arif Hakim',
    isVerified: true,
    rating: 4.7,
    trips: 158,
    price: 10,
    tags: ['Lift & ramp routes', '2 languages'],
    distance: 1.6,
    avatarBgColor: '#FCF2DC',
    avatarTextColor: '#966314',
  },
];

const FILTERS = ['Available now', 'Top rated', 'Wheelchair pro'];

export default function TravelBuddyScreen() {

  const handleRedeemPress = () => {
      Alert.alert(
        "Confirm ", // Title
        "Do you want to assign this person?", // Message
        [
          {
            text: "Cancel",
            style: "cancel"
          },
          { 
            text: "Yes", 
            onPress: () => {
              // Put your actual backend or state updating logic here
              console.log("Discount redeemed successfully!");
              Alert.alert("Success!");
            } 
          }
        ]
      );
    };
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        
        {/* --- Header --- */}
        <View style={styles.header}>
        
          <View style={styles.headerTextContainer}>
            <Text style={styles.headerTitle}>Travel Buddy</Text>
            <Text style={styles.headerSubtitle}>Hire a verified buddy to travel with you</Text>
          </View>
        </View>

        {/* --- Route Card --- */}
        <View style={styles.routeCard}>
          <Text style={styles.routeIcon}>🚆</Text>
          <Text style={styles.routeTextBold}>KL Sentral</Text>
          <Text style={styles.routeArrow}>→</Text>
          <Text style={styles.routeTextBold}>Ampang Park</Text>
        </View>

        {/* --- Search Bar --- */}
        <View style={styles.searchContainer}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Search by name or skill..."
            placeholderTextColor="#A0A0A0"
          />
        </View>

        {/* --- Filters (Scrollable) --- */}
        <View style={styles.filtersContainer}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filtersContent}>
            {FILTERS.map((filter, index) => {
              const isActive = index === 0;
              return (
                <TouchableOpacity
                  key={filter}
                  style={[styles.filterChip, isActive && styles.filterChipActive]}
                >
                  <Text style={[styles.filterText, isActive && styles.filterTextActive]}>
                    {filter}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>

        {/* --- Buddy List --- */}
        <ScrollView contentContainerStyle={styles.listContainer} showsVerticalScrollIndicator={false}>
          {BUDDIES_DATA.map((buddy) => (
            <View key={buddy.id}>


            <TouchableOpacity style={styles.card} onPress={handleRedeemPress}>

             
              
              {/* Left Column: Avatar */}
              <View style={styles.cardLeft}>
                <View style={[styles.avatar, { backgroundColor: buddy.avatarBgColor }]}>
                  <Text style={[styles.avatarText, { color: buddy.avatarTextColor }]}>
                    {buddy.initials}
                  </Text>
                </View>
                <View style={styles.onlineDot} />
              </View>

              {/* Middle Column: Details */}
              <View style={styles.cardMiddle}>
                <View style={styles.nameRow}>
                  <Text style={styles.buddyName}>{buddy.name}</Text>
                  {buddy.isVerified && (
                    <View style={styles.verifiedBadge}>
                      <Text style={styles.verifiedCheck}>✓</Text>
                    </View>
                  )}
                </View>

                <View style={styles.ratingRow}>
                  <Text style={styles.starIcon}>★</Text>
                  <Text style={styles.ratingText}>
                    <Text style={styles.ratingBold}>{buddy.rating}</Text> · {buddy.trips} trips
                  </Text>
                </View>

                <View style={styles.tagsContainer}>
                  {buddy.tags.map((tag, i) => (
                    <View key={i} style={styles.tagBadge}>
                      <Text style={styles.tagText}>{tag}</Text>
                    </View>
                  ))}
                </View>
              </View>

              {/* Right Column: Price & Distance */}
              <View style={styles.cardRight}>
                
                
                <View style={styles.distanceContainer}>
                  <Text style={styles.pinIcon}>📍</Text>
                  <Text style={styles.distanceText}>{buddy.distance} km</Text>
                </View>
              </View>

            </TouchableOpacity>
            </View>
            
          ))}
          {/* Bottom Padding for scroll space above SOS button */}
          <View style={{ height: 80 }} />
        </ScrollView>
      </View>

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

// --- Styles ---
const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F5F7FA', // Match the light grayish-blue background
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
 floatingSosButton: {
    position: 'absolute',
    bottom: -29,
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
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: Platform.OS === 'android' ? 24 : 10,
  },
  // Header
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#EAEAEA',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  backButtonText: {
    fontSize: 18,
    color: '#333',
    fontWeight: '600',
  },
  headerTextContainer: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#1A202C',
  },
  headerSubtitle: {
    fontSize: 13,
    color: '#718096',
    marginTop: 2,
  },
  // Route Card
  routeCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E6F0FA',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    marginBottom: 16,
  },
  routeIcon: {
    fontSize: 16,
    marginRight: 8,
  },
  routeTextBold: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1E4E79',
  },
  routeArrow: {
    fontSize: 14,
    color: '#1E4E79',
    marginHorizontal: 8,
    fontWeight: 'bold',
  },
  // Search Bar
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#EAEAEA',
    borderRadius: 12,
    paddingHorizontal: 16,
    height: 48,
    marginBottom: 16,
  },
  searchIcon: {
    fontSize: 16,
    marginRight: 8,
    color: '#A0A0A0',
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: '#333',
  },
  // Filters
  filtersContainer: {
    marginBottom: 20,
  },
  filtersContent: {
    paddingRight: 16,
  },
  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#EAEAEA',
    marginRight: 10,
  },
  filterChipActive: {
    backgroundColor: '#166EBC',
    borderColor: '#166EBC',
  },
  filterText: {
    fontSize: 14,
    color: '#4A5568',
    fontWeight: '500',
  },
  filterTextActive: {
    color: '#FFFFFF',
  },
  // List & Cards
  listContainer: {
    paddingBottom: 20,
  },
  card: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    // Soft shadow
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  // Card - Left
  cardLeft: {
    marginRight: 16,
    alignItems: 'center',
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: 18,
    fontWeight: '700',
  },
  onlineDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#38A169', // Green status dot
    borderWidth: 2,
    borderColor: '#FFFFFF',
    position: 'absolute',
    bottom: 0,
    right: 0,
  },
  // Card - Middle
  cardMiddle: {
    flex: 1,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  buddyName: {
    fontSize: 16,
    fontWeight: '800',
    color: '#1A202C',
    marginRight: 6,
  },
  verifiedBadge: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#166EBC',
    justifyContent: 'center',
    alignItems: 'center',
  },
  verifiedCheck: {
    color: '#FFF',
    fontSize: 10,
    fontWeight: 'bold',
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  starIcon: {
    color: '#D69E2E',
    fontSize: 14,
    marginRight: 4,
  },
  ratingText: {
    fontSize: 13,
    color: '#718096',
  },
  ratingBold: {
    fontWeight: '700',
    color: '#4A5568',
  },
  tagsContainer: {
    alignItems: 'flex-start',
  },
  tagBadge: {
    backgroundColor: '#F7FAFC',
    borderWidth: 1,
    borderColor: '#EDF2F7',
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 4,
    marginBottom: 6,
  },
  tagText: {
    fontSize: 12,
    color: '#4A5568',
  },
  // Card - Right
  cardRight: {
    alignItems: 'flex-end',
    justifyContent: 'space-between',
  },
  priceContainer: {
    alignItems: 'flex-end',
  },
  priceBold: {
    fontSize: 16,
    fontWeight: '800',
    color: '#1A202C',
  },
  perTripText: {
    fontSize: 12,
    color: '#A0AEC0',
    marginTop: 2,
  },
  distanceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  pinIcon: {
    fontSize: 12,
    marginRight: 4,
    color: '#A0AEC0',
  },
  distanceText: {
    fontSize: 12,
    color: '#A0AEC0',
    fontWeight: '500',
  },
  // SOS Button
  sosButton: {
    position: 'absolute',
    bottom: 24,
    right: 24,
    backgroundColor: '#E53E3E',
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    // Shadow / Glow effect
    shadowColor: '#E53E3E',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 6,
  },
  sosIcon: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '900',
    marginBottom: -2,
  },
  sosText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  redeemButton: {
    backgroundColor: '#2563EB',
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
    marginTop: 4,
  },
  redeemButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
});