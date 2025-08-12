import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  SafeAreaView,
  StatusBar,
  Alert
} from 'react-native';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';

const DriverProfile = () => {
  // Mock data - later you'll replace this with data from your backend
  const [driverData, setDriverData] = useState({
    name: "John Doe",
    rating: 4.8,
    reviews: 127,
    verified: true,
    vehicle: {
      type: "Sedan",
      model: "Honda Civic",
      year: "2020",
      number: "KL-07-AB-1234",
      color: "White"
    },
    trip: {
      status: "confirmed",
      estimatedArrival: "15 mins",
      totalCost: "₹250",
      pickupLocation: "MG Road, Thrissur",
      paymentMethod: "Cash"
    },
    profileImage: null // You can add image URL here
  });

  const handleReportIssue = () => {
    Alert.alert(
      "Report Issue",
      "What issue would you like to report?",
      [
        { text: "Driver not arrived", onPress: () => console.log("Issue: Driver not arrived") },
        { text: "Wrong vehicle", onPress: () => console.log("Issue: Wrong vehicle") },
        { text: "Other", onPress: () => console.log("Issue: Other") },
        { text: "Cancel", style: "cancel" }
      ]
    );
  };

  const handleChat = () => {
    Alert.alert("Chat", "Opening chat with driver...");
    // Later you'll navigate to chat screen
  };

  const handleCall = () => {
    Alert.alert("Call Driver", "Calling driver...");
    // Later you'll implement actual calling functionality
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed': return '#4CAF50';
      case 'pending': return '#FF9800';
      case 'completed': return '#2196F3';
      default: return '#757575';
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Driver Profile</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Driver Info Card */}
        <View style={styles.driverCard}>
          <View style={styles.driverHeader}>
            <View style={styles.driverImageContainer}>
              {driverData.profileImage ? (
                <Image source={{ uri: driverData.profileImage }} style={styles.driverImage} />
              ) : (
                <View style={styles.driverImagePlaceholder}>
                  <Ionicons name="person" size={40} color="#fff" />
                </View>
              )}
              {driverData.verified && (
                <View style={styles.verifiedBadge}>
                  <MaterialIcons name="verified" size={20} color="#4CAF50" />
                </View>
              )}
            </View>
            
            <View style={styles.driverInfo}>
              <Text style={styles.driverName}>{driverData.name}</Text>
              <View style={styles.ratingContainer}>
                <Ionicons name="star" size={16} color="#FFD700" />
                <Text style={styles.rating}>{driverData.rating}</Text>
                <Text style={styles.reviews}>({driverData.reviews} reviews)</Text>
              </View>
              {driverData.verified && (
                <View style={styles.verifiedContainer}>
                  <MaterialIcons name="verified-user" size={16} color="#4CAF50" />
                  <Text style={styles.verifiedText}>Verified Driver</Text>
                </View>
              )}
            </View>
          </View>

          {/* Action Buttons */}
          <View style={styles.actionButtons}>
            <TouchableOpacity style={styles.chatButton} onPress={handleChat}>
              <Ionicons name="chatbubble-outline" size={20} color="#2196F3" />
              <Text style={styles.chatButtonText}>Chat</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.callButton} onPress={handleCall}>
              <Ionicons name="call-outline" size={20} color="#4CAF50" />
              <Text style={styles.callButtonText}>Call</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Vehicle Details */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Vehicle Details</Text>
          <View style={styles.vehicleInfo}>
            <View style={styles.vehicleRow}>
              <Ionicons name="car-outline" size={20} color="#666" />
              <Text style={styles.vehicleText}>
                {driverData.vehicle.year} {driverData.vehicle.model}
              </Text>
            </View>
            <View style={styles.vehicleRow}>
              <MaterialIcons name="confirmation-number" size={20} color="#666" />
              <Text style={styles.vehicleText}>{driverData.vehicle.number}</Text>
            </View>
            <View style={styles.vehicleRow}>
              <Ionicons name="color-palette-outline" size={20} color="#666" />
              <Text style={styles.vehicleText}>{driverData.vehicle.color} {driverData.vehicle.type}</Text>
            </View>
          </View>
        </View>

        {/* Trip Status */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Current Trip</Text>
          <View style={styles.tripInfo}>
            <View style={styles.statusContainer}>
              <View style={[styles.statusDot, { backgroundColor: getStatusColor(driverData.trip.status) }]} />
              <Text style={[styles.statusText, { color: getStatusColor(driverData.trip.status) }]}>
                {driverData.trip.status.charAt(0).toUpperCase() + driverData.trip.status.slice(1)}
              </Text>
            </View>
            
            <View style={styles.tripDetails}>
              <View style={styles.tripRow}>
                <Ionicons name="time-outline" size={18} color="#666" />
                <Text style={styles.tripText}>Estimated Arrival: {driverData.trip.estimatedArrival}</Text>
              </View>
              <View style={styles.tripRow}>
                <Ionicons name="location-outline" size={18} color="#666" />
                <Text style={styles.tripText}>Pickup: {driverData.trip.pickupLocation}</Text>
              </View>
              <View style={styles.tripRow}>
                <Ionicons name="card-outline" size={18} color="#666" />
                <Text style={styles.tripText}>Payment: {driverData.trip.paymentMethod}</Text>
              </View>
              <View style={styles.tripRow}>
                <Ionicons name="cash-outline" size={18} color="#666" />
                <Text style={styles.tripText}>Total Cost: {driverData.trip.totalCost}</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Safety & Help */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Safety & Help</Text>
          <TouchableOpacity style={styles.helpOption} onPress={handleReportIssue}>
            <Ionicons name="flag-outline" size={20} color="#FF5722" />
            <Text style={styles.helpText}>Report an Issue</Text>
            <Ionicons name="chevron-forward" size={20} color="#ccc" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.helpOption}>
            <Ionicons name="shield-outline" size={20} color="#2196F3" />
            <Text style={styles.helpText}>Safety Center</Text>
            <Ionicons name="chevron-forward" size={20} color="#ccc" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.helpOption}>
            <Ionicons name="help-circle-outline" size={20} color="#4CAF50" />
            <Text style={styles.helpText}>Get Help</Text>
            <Ionicons name="chevron-forward" size={20} color="#ccc" />
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000',
  },
  placeholder: {
    width: 32,
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
  },
  driverCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginTop: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  driverHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  driverImageContainer: {
    position: 'relative',
    marginRight: 16,
  },
  driverImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
  },
  driverImagePlaceholder: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#666',
    justifyContent: 'center',
    alignItems: 'center',
  },
  verifiedBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 2,
  },
  driverInfo: {
    flex: 1,
  },
  driverName: {
    fontSize: 20,
    fontWeight: '700',
    color: '#000',
    marginBottom: 4,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  rating: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
    marginLeft: 4,
    marginRight: 4,
  },
  reviews: {
    fontSize: 14,
    color: '#666',
  },
  verifiedContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  verifiedText: {
    fontSize: 14,
    color: '#4CAF50',
    marginLeft: 4,
    fontWeight: '500',
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  chatButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#E3F2FD',
    paddingVertical: 12,
    borderRadius: 8,
  },
  chatButtonText: {
    color: '#2196F3',
    fontWeight: '600',
    marginLeft: 8,
  },
  callButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#E8F5E8',
    paddingVertical: 12,
    borderRadius: 8,
  },
  callButtonText: {
    color: '#4CAF50',
    fontWeight: '600',
    marginLeft: 8,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginTop: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000',
    marginBottom: 12,
  },
  vehicleInfo: {
    gap: 12,
  },
  vehicleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  vehicleText: {
    fontSize: 16,
    color: '#333',
    marginLeft: 12,
  },
  tripInfo: {
    gap: 16,
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 8,
  },
  statusText: {
    fontSize: 16,
    fontWeight: '600',
  },
  tripDetails: {
    gap: 12,
  },
  tripRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  tripText: {
    fontSize: 15,
    color: '#333',
    marginLeft: 10,
  },
  helpOption: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  helpText: {
    flex: 1,
    fontSize: 16,
    color: '#333',
    marginLeft: 12,
  },
});

export default DriverProfile;