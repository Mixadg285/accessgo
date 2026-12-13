import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Alert,
} from 'react-native';
import { Link } from 'expo-router';

export default function TravelBuddyRewards() {

  const handleRedeemPress = () => {
    Alert.alert(
      "Confirm Redemption", // Title
      "Do you want to redeem your 10% discount for the RapidKL Monthly Pass now?", // Message
      [
        {
          text: "Cancel",
          style: "cancel"
        },
        { 
          text: "Yes, Redeem", 
          onPress: () => {
            // Put your actual backend or state updating logic here
            console.log("Discount redeemed successfully!");
            Alert.alert("Success!", "Your discount has been applied to your account.");
          } 
        }
      ]
    );
  };
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* --- HEADER SECTION --- */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton}>
            <Text style={styles.backArrow}>‹</Text>
          </TouchableOpacity>
          <View style={styles.headerTextContainer}>
            <Text style={styles.headerTitle}>Travel Buddy Rewards</Text>
            <Text style={styles.headerSubtitle}>Earn discounts for helping travellers</Text>
          </View>
        </View>

        {/* --- HERO CARD (BLUE) --- */}
        <View style={styles.heroCard}>
          <Text style={styles.heroTagline}>TRAVELLERS YOU'VE HELPED</Text>
          <Text style={styles.heroNumber}>12</Text>
          
          <View style={styles.badgeContainer}>
            <Text style={styles.badgeText}>✓ 10% discount unlocked</Text>
          </View>

          {/* Progress Bar Container */}
          <View style={styles.progressSection}>
            <View style={styles.progressLabels}>
              <Text style={styles.progressTextLeft}>12 helped</Text>
              <Text style={styles.progressTextRight}>25 → 25% off</Text>
            </View>
            <View style={styles.progressBarTrack}>
              <View style={[styles.progressBarFill, { width: '48%' }]} />
            </View>
          </View>

          <Text style={styles.heroFooterText}>
            13 more travellers to unlock 25% off your RapidKL Monthly Pass.
          </Text>
        </View>

        {/* --- REWARD MILESTONES SECTION --- */}
        <Text style={styles.sectionTitle}>Reward milestones</Text>
        
        <View style={styles.cardContainer}>
          {/* Milestone 1 (Unlocked) */}
          <View style={[styles.milestoneRow, styles.borderBottom]}>
            <View style={[styles.iconCircle, styles.iconCircleSuccess]}>
              <Text style={styles.checkIcon}>✓</Text>
            </View>
            <View style={styles.milestoneTextContainer}>
              <Text style={styles.milestoneTitle}>10% off RapidKL Monthly Pass</Text>
              <Text style={styles.milestoneSubtitle}>Help 10 travellers</Text>
            </View>
            <View style={styles.unlockedBadge}>
              <Text style={styles.unlockedBadgeText}>Unlocked</Text>
            </View>
          </View>

          {/* Milestone 2 (Locked) */}
          <View style={[styles.milestoneRow, styles.borderBottom]}>
            <View style={styles.iconCircle}>
              <Text style={styles.iconCircleText}>25</Text>
            </View>
            <View style={styles.milestoneTextContainer}>
              <Text style={[styles.milestoneTitle, styles.textMuted]}>25% off RapidKL Monthly Pass</Text>
              <Text style={styles.milestoneSubtitle}>Help 25 travellers</Text>
            </View>
          </View>

          {/* Milestone 3 (Locked) */}
          <View style={styles.milestoneRow}>
            <View style={styles.iconCircle}>
              <Text style={styles.iconCircleText}>50</Text>
            </View>
            <View style={styles.milestoneTextContainer}>
              <Text style={[styles.milestoneTitle, styles.textMuted]}>50% off RapidKL Monthly Pass</Text>
              <Text style={styles.milestoneSubtitle}>Help 50 travellers</Text>
            </View>
          </View>
        </View>

        {/* --- REDEEM SECTION --- */}
        <Text style={styles.sectionTitle}>Redeem</Text>
        
        <View style={styles.cardContainer}>
          <View style={styles.redeemInfoRow}>
            <View style={styles.trainIconContainer}>
              <Text style={styles.trainIcon}>🚆</Text>
            </View>
            <View style={styles.redeemTextContainer}>
              <Text style={styles.redeemTitle}>RapidKL Monthly Pass</Text>
              <Text style={styles.redeemSubtitle}>10% discount available</Text>
            </View>
          </View>

        <TouchableOpacity style={styles.redeemButton} onPress={handleRedeemPress}>
          <Text style={styles.redeemButtonText}>Redeem 10 % discount</Text>
        </TouchableOpacity>
        </View>

        {/* --- FOOTER EXPLANATION --- */}
        <Text style={styles.footerHintText}>
          You earn 1 point each time a traveller taps "Done" after...
        </Text>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  /* Header Styles */
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 15,
    marginBottom: 20,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  backArrow: {
    fontSize: 28,
    color: '#1F2937',
    bottom: 2, // Slight visual adjustment
  },
  headerTextContainer: {
    marginLeft: 15,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#111827',
  },
  headerSubtitle: {
    fontSize: 13,
    color: '#6B7280',
    marginTop: 2,
  },
  /* Hero Card Styles */
  heroCard: {
    backgroundColor: '#0A5CA6',
    borderRadius: 20,
    padding: 20,
    alignItems: 'center',
    marginBottom: 25,
  },
  heroTagline: {
    color: '#E0F2FE',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  heroNumber: {
    color: '#FFFFFF',
    fontSize: 56,
    fontWeight: '800',
    marginVertical: 4,
  },
  badgeContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingVertical: 6,
    paddingHorizontal: 16,
    borderRadius: 20,
    marginBottom: 20,
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '600',
  },
  progressSection: {
    width: '100%',
    marginBottom: 12,
  },
  progressLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  progressTextLeft: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  progressTextRight: {
    color: '#E0F2FE',
    fontSize: 12,
    fontWeight: '500',
  },
  progressBarTrack: {
    height: 8,
    width: '100%',
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 4,
  },
  heroFooterText: {
    color: '#E0F2FE',
    fontSize: 12,
    textAlign: 'center',
    lineHeight: 16,
  },
  /* Section Titles */
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 12,
    marginTop: 5,
  },
  /* Generic Card Container */
  cardContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    paddingHorizontal: 16,
    marginBottom: 25,
    // Soft shadow logic
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },
  /* Milestone List Styles */
  milestoneRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
  },
  borderBottom: {
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  iconCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconCircleSuccess: {
    backgroundColor: '#10B981',
  },
  checkIcon: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 16,
  },
  iconCircleText: {
    color: '#9CA3AF',
    fontWeight: '600',
    fontSize: 13,
  },
  milestoneTextContainer: {
    flex: 1,
    marginLeft: 12,
  },
  milestoneTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1F2937',
  },
  milestoneSubtitle: {
    fontSize: 12,
    color: '#9CA3AF',
    marginTop: 2,
  },
  textMuted: {
    color: '#6B7280',
  },
  unlockedBadge: {
    backgroundColor: '#DCFCE7',
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 8,
  },
  unlockedBadgeText: {
    color: '#15803D',
    fontSize: 12,
    fontWeight: '600',
  },
  /* Redeem Section Styles */
  redeemInfoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 16,
    paddingBottom: 12,
  },
  trainIconContainer: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#E0F2FE',
    alignItems: 'center',
    justifyContent: 'center',
  },
  trainIcon: {
    fontSize: 20,
  },
  redeemTextContainer: {
    marginLeft: 12,
  },
  redeemTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1F2937',
  },
  redeemSubtitle: {
    fontSize: 13,
    color: '#16A34A',
    fontWeight: '600',
    marginTop: 2,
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
  /* Footer Hint */
  footerHintText: {
    color: '#2563EB',
    fontSize: 12,
    textAlign: 'center',
    lineHeight: 16,
    opacity: 0.8,
  },
});