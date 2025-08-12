import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  RefreshControl,
  Alert,
  ListRenderItem
} from 'react-native';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';

type Booking = {
  id: string;
  serviceName: string;
  providerName: string;
  status: string;
  scheduledDate: string;
  scheduledTime: string;
  totalAmount: string;
  serviceType: string;
  pickupLocation?: string;
  dropLocation?: string;
  vehicleNumber?: string;
  address?: string;
  rating?: number;
};

const MyBookings = () => {
  const [activeTab, setActiveTab] = useState<'current' | 'past'>('current');
  const [refreshing, setRefreshing] = useState(false);

  // Mock data - later replace with backend API calls
  const [bookingsData, setBookingsData] = useState<{
    current: Booking[];
    past: Booking[];
  }>({
    current: [
      {
        id: '1',
        serviceName: 'Driver Service',
        providerName: 'John Doe',
        status: 'confirmed',
        scheduledDate: '2024-12-20',
        scheduledTime: '14:30',
        totalAmount: '₹250',
        serviceType: 'driver',
        pickupLocation: 'MG Road, Thrissur',
        dropLocation: 'Vadakkanchery',
        vehicleNumber: 'KL-07-AB-1234'
      },
      {
        id: '2',
        serviceName: 'House Cleaning',
        providerName: 'Sarah Wilson',
        status: 'pending',
        scheduledDate: '2024-12-21',
        scheduledTime: '10:00',
        totalAmount: '₹800',
        serviceType: 'cleaning',
        address: 'Round North, Thrissur'
      }
    ],
    past: [
      {
        id: '3',
        serviceName: 'Electrical Help',
        providerName: 'Mike Johnson',
        status: 'completed',
        scheduledDate: '2024-12-15',
        scheduledTime: '16:00',
        totalAmount: '₹500',
        serviceType: 'electrical',
        address: 'Punkunnam, Thrissur',
        rating: 5
      },
      {
        id: '4',
        serviceName: 'Driver Service',
        providerName: 'David Smith',
        status: 'completed',
        scheduledDate: '2024-12-10',
        scheduledTime: '09:00',
        totalAmount: '₹180',
        serviceType: 'driver',
        pickupLocation: 'Railway Station',
        dropLocation: 'Medical College',
        vehicleNumber: 'KL-08-CD-5678',
        rating: 4
      },
      {
        id: '5',
        serviceName: 'Moving Service',
        providerName: 'Robert Brown',
        status: 'cancelled',
        scheduledDate: '2024-12-08',
        scheduledTime: '11:00',
        totalAmount: '₹1200',
        serviceType: 'moving',
        address: 'Chembukkavu, Thrissur'
      }
    ]
  });

  const onRefresh = () => {
    setRefreshing(true);
    // Simulate API call
    setTimeout(() => {
      setRefreshing(false);
      Alert.alert('Refreshed', 'Bookings updated successfully');
    }, 1500);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed': return '#4CAF50';
      case 'pending': return '#FF9800';
      case 'completed': return '#2196F3';
      case 'cancelled': return '#F44336';
      default: return '#757575';
    }
  };

  const getServiceIcon = (serviceType: string): keyof typeof Ionicons.glyphMap => {
    switch (serviceType) {
      case 'driver': return 'car-outline';
      case 'cleaning': return 'home-outline';
      case 'electrical': return 'flash-outline';
      case 'moving': return 'cube-outline';
      default: return 'construct-outline';
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', { 
      day: 'numeric', 
      month: 'short', 
      year: 'numeric' 
    });
  };

  const handleBookingPress = (booking: Booking) => {
    const buttons: import('react-native').AlertButton[] = [{ text: 'OK' }];
    if (booking.status === 'completed' && !booking.rating) {
      buttons.push({
        text: 'Rate Service',
        onPress: () => handleRateService(booking)
      });
    }
    Alert.alert(
      'Booking Details',
      `Service: ${booking.serviceName}\nProvider: ${booking.providerName}\nStatus: ${booking.status}`,
      buttons
    );
  };

  const handleRateService = (booking: Booking) => {
    Alert.alert('Rate Service', `Rate your experience with ${booking.providerName}`);
    // Later you'll implement rating functionality
  };

  const handleCancelBooking = (booking: Booking) => {
    Alert.alert(
      'Cancel Booking',
      `Are you sure you want to cancel this booking with ${booking.providerName}?`,
      [
        { text: 'No', style: 'cancel' },
        {
          text: 'Yes, Cancel',
          style: 'destructive',
          onPress: () => {
            // Later you'll implement cancel functionality
            Alert.alert('Cancelled', 'Booking has been cancelled');
          }
        }
      ]
    );
  };

  const renderBookingCard: ListRenderItem<Booking> = ({ item }) => (
    <TouchableOpacity 
      style={styles.bookingCard} 
      onPress={() => handleBookingPress(item)}
      activeOpacity={0.7}
    >
      <View style={styles.bookingHeader}>
        <View style={styles.serviceInfo}>
          <Ionicons 
            name={getServiceIcon(item.serviceType)} 
            size={24} 
            color="#2196F3" 
          />
          <View style={styles.serviceDetails}>
            <Text style={styles.serviceName}>{item.serviceName}</Text>
            <Text style={styles.providerName}>by {item.providerName}</Text>
          </View>
        </View>
        <View style={styles.statusContainer}>
          <View style={[styles.statusDot, { backgroundColor: getStatusColor(item.status) }]} />
          <Text style={[styles.statusText, { color: getStatusColor(item.status) }]}>
            {item.status.charAt(0).toUpperCase() + item.status.slice(1)}
          </Text>
        </View>
      </View>

      <View style={styles.bookingDetails}>
        <View style={styles.dateTimeContainer}>
          <Ionicons name="calendar-outline" size={16} color="#666" />
          <Text style={styles.dateText}>{formatDate(item.scheduledDate)}</Text>
          <Ionicons name="time-outline" size={16} color="#666" style={{ marginLeft: 16 }} />
          <Text style={styles.timeText}>{item.scheduledTime}</Text>
        </View>

        {/* Location details for different service types */}
        {item.serviceType === 'driver' && (
          <View style={styles.locationContainer}>
            <Ionicons name="location-outline" size={16} color="#666" />
            <Text style={styles.locationText}>
              {item.pickupLocation} → {item.dropLocation}
            </Text>
          </View>
        )}

        {item.serviceType !== 'driver' && item.address && (
          <View style={styles.locationContainer}>
            <Ionicons name="location-outline" size={16} color="#666" />
            <Text style={styles.locationText}>{item.address}</Text>
          </View>
        )}

        {item.vehicleNumber && (
          <View style={styles.vehicleContainer}>
            <MaterialIcons name="confirmation-number" size={16} color="#666" />
            <Text style={styles.vehicleText}>{item.vehicleNumber}</Text>
          </View>
        )}
      </View>

      <View style={styles.bookingFooter}>
        <Text style={styles.amountText}>{item.totalAmount}</Text>
        
        {/* Rating for completed bookings */}
        {item.status === 'completed' && item.rating && (
          <View style={styles.ratingContainer}>
            {[...Array(5)].map((_, index) => (
              <Ionicons
                key={index}
                name={index < item.rating! ? "star" : "star-outline"}
                size={16}
                color={index < item.rating! ? "#FFD700" : "#ccc"}
              />
            ))}
          </View>
        )}

        {/* Action buttons based on status */}
        {item.status === 'pending' && (
          <TouchableOpacity 
            style={styles.cancelButton}
            onPress={() => handleCancelBooking(item)}
          >
            <Text style={styles.cancelButtonText}>Cancel</Text>
          </TouchableOpacity>
        )}

        {item.status === 'completed' && !item.rating && (
          <TouchableOpacity 
            style={styles.rateButton}
            onPress={() => handleRateService(item)}
          >
            <Text style={styles.rateButtonText}>Rate</Text>
          </TouchableOpacity>
        )}
      </View>
    </TouchableOpacity>
  );

  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      <Ionicons 
        name={activeTab === 'current' ? "calendar-outline" : "time-outline"} 
        size={64} 
        color="#ccc" 
      />
      <Text style={styles.emptyTitle}>
        No {activeTab} bookings
      </Text>
      <Text style={styles.emptySubtitle}>
        {activeTab === 'current' 
          ? "You don't have any upcoming bookings"
          : "You haven't completed any services yet"
        }
      </Text>
    </View>
  );

  const currentBookings = bookingsData.current || [];
  const pastBookings = bookingsData.past || [];
  const activeBookings = activeTab === 'current' ? currentBookings : pastBookings;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>My Bookings</Text>
        <TouchableOpacity style={styles.refreshButton} onPress={onRefresh}>
          <Ionicons name="refresh-outline" size={24} color="#2196F3" />
        </TouchableOpacity>
      </View>

      {/* Tab Navigation */}
      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'current' && styles.activeTab]}
          onPress={() => setActiveTab('current')}
        >
          <Text style={[styles.tabText, activeTab === 'current' && styles.activeTabText]}>
            Current ({currentBookings.length})
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'past' && styles.activeTab]}
          onPress={() => setActiveTab('past')}
        >
          <Text style={[styles.tabText, activeTab === 'past' && styles.activeTabText]}>
            Past ({pastBookings.length})
          </Text>
        </TouchableOpacity>
      </View>

      {/* Bookings List */}
      <FlatList<Booking>
        data={activeBookings}
        renderItem={renderBookingCard}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        ListEmptyComponent={renderEmptyState}
      />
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
  refreshButton: {
    padding: 4,
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  tab: {
    flex: 1,
    paddingVertical: 16,
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  activeTab: {
    borderBottomColor: '#2196F3',
  },
  tabText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#666',
  },
  activeTabText: {
    color: '#2196F3',
    fontWeight: '600',
  },
  listContainer: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 20,
  },
  bookingCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginVertical: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  bookingHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  serviceInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  serviceDetails: {
    marginLeft: 12,
    flex: 1,
  },
  serviceName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
  },
  providerName: {
    fontSize: 14,
    color: '#666',
    marginTop: 2,
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
  },
  bookingDetails: {
    marginBottom: 12,
  },
  dateTimeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  dateText: {
    fontSize: 14,
    color: '#333',
    marginLeft: 6,
  },
  timeText: {
    fontSize: 14,
    color: '#333',
    marginLeft: 6,
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  locationText: {
    fontSize: 14,
    color: '#333',
    marginLeft: 6,
    flex: 1,
  },
  vehicleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  vehicleText: {
    fontSize: 14,
    color: '#333',
    marginLeft: 6,
  },
  bookingFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  amountText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#2196F3',
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  cancelButton: {
    backgroundColor: '#FFEBEE',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 6,
  },
  cancelButtonText: {
    color: '#F44336',
    fontSize: 14,
    fontWeight: '600',
  },
  rateButton: {
    backgroundColor: '#E8F5E8',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 6,
  },
  rateButtonText: {
    color: '#4CAF50',
    fontSize: 14,
    fontWeight: '600',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 100,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#333',
    marginTop: 16,
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    paddingHorizontal: 32,
  },
});

export default MyBookings;