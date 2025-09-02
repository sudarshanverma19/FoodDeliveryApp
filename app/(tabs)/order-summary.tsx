import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '@/lib/firebaseConfig';

type OrderItem = {
  id: string;
  name: string;
  price: number;
  quantity: number;
};

export default function OrderSummary() {
  const [orderItems, setOrderItems] = useState<OrderItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchOrders() {
      try {
        const querySnapshot = await getDocs(collection(db, 'orderDetails'));
        const items: OrderItem[] = [];

        querySnapshot.forEach((doc) => {
          const data = doc.data();
          const price = Number(data.price);
          const quantity = Number(data.quantity);

          // Only push valid items with numeric price and quantity
          if (!isNaN(price) && !isNaN(quantity)) {
            items.push({
              id: doc.id,
              name: data.name,
              price,
              quantity,
            });
          }
        });

        setOrderItems(items);
      } catch (error) {
        console.error('Error fetching order data:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchOrders();
  }, []);

  const grandTotal = orderItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const handlePay = () => {
    Alert.alert('Payment', `Paying ₹${grandTotal.toFixed(2)}...`);
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#2196F3" />
        <Text>Loading order data...</Text>
      </View>
    );
  }

  if (orderItems.length === 0) {
    return (
      <View style={styles.center}>
        <Text>No orders found.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Order Summary</Text>

      <Text style={styles.sectionTitle}>Items:</Text>
      <FlatList
        data={orderItems}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.itemRow}>
            <Text style={styles.itemName}>{item.name}</Text>
            <Text style={styles.itemDetail}>
              ₹{item.price} x {item.quantity} = ₹
              {(item.price * item.quantity).toFixed(2)}
            </Text>
          </View>
        )}
      />

      <View style={styles.divider} />

      <Text style={styles.totalLabel}>Price Breakdown:</Text>
      {orderItems.map((item) => (
        <Text key={item.id} style={styles.breakdown}>
          {item.name}: ₹{item.price} × {item.quantity} = ₹
          {(item.price * item.quantity).toFixed(2)}
        </Text>
      ))}

      <Text style={styles.grandTotal}>Total: ₹{grandTotal.toFixed(2)}</Text>

      <TouchableOpacity style={styles.payButton} onPress={handlePay}>
        <Text style={styles.payButtonText}>Pay</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fff' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  heading: { fontSize: 22, fontWeight: 'bold', marginBottom: 20 },
  sectionTitle: { fontSize: 18, fontWeight: '600', marginBottom: 10 },
  itemRow: {
    marginBottom: 12,
    paddingBottom: 8,
    borderBottomWidth: 1,
    borderColor: '#eee',
  },
  itemName: { fontSize: 16, fontWeight: '600' },
  itemDetail: { fontSize: 14, color: '#333' },
  totalLabel: {
    marginTop: 20,
    fontSize: 16,
    fontWeight: '600',
    borderBottomWidth: 1,
    borderColor: '#ccc',
    paddingBottom: 5,
  },
  breakdown: { fontSize: 14, marginTop: 4 },
  grandTotal: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 20,
    textAlign: 'center',
    color: '#2e7d32',
  },
  divider: {
    height: 1,
    backgroundColor: '#ddd',
    marginVertical: 16,
  },
  payButton: {
    marginTop: 24,
    backgroundColor: '#007bff',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  payButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
