import React from 'react';
import {
  View,
  Text,
  FlatList,
  Button,
  StyleSheet,
  Image,
  TouchableOpacity,
} from 'react-native';
import { useRouter } from 'expo-router' ;
import { useCart } from '@/contexts/CartContext';
export default function CartScreen() {
  const { cartItems, updateQuantity, clearCart } = useCart();
   const router = useRouter();

   const handleProceed = () => {
   const cartData = JSON.stringify(cartItems);
    router.push({
    pathname: '/order-summary',
    params: { cartItems: cartData },
        });
    };

  const renderItem = ({ item }) => (
    <View style={styles.itemContainer}>
      {item.image ? (
        <Image source={{ uri: item.image }} style={styles.image} />
      ) : null}
      <Text style={styles.name}>{item.name}</Text>
      {item.description ? (
        <Text style={styles.description}>{item.description}</Text>
      ) : null}
      <Text style={styles.price}>₹{item.price}</Text>
      <Text style={styles.quantity}>Quantity: {item.quantity}</Text>
      <View style={styles.buttons}>
        <Button
          title="-"
          onPress={() =>
            item.quantity > 1 ? updateQuantity(item.id, item.quantity - 1) : null
          }
        />
        <Button
          title="+"
          onPress={() => updateQuantity(item.id, item.quantity + 1)}
        />
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      {cartItems.length === 0 ? (
        <Text style={styles.emptyText}>Your cart is empty</Text>
      ) : (
        <>
          <FlatList
            data={cartItems}
            keyExtractor={(item) => item.id}
            renderItem={renderItem}
          />
          <View style={styles.footer}>
            <Button title="Clear Cart" onPress={clearCart} />
            <TouchableOpacity
            style={styles.orderButton}
            onPress={handleProceed}>
            <Text style={styles.orderText}>Proceed to Order Summary</Text>
            </TouchableOpacity>

          </View>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  emptyText: { fontSize: 18, textAlign: 'center', marginTop: 50 },
  itemContainer: {
    marginBottom: 15,
    padding: 10,
    borderWidth: 1,
    borderRadius: 6,
    borderColor: '#ccc',
    backgroundColor: '#fff',
  },
  image: { width: '100%', height: 150, borderRadius: 8, marginBottom: 8 },
  name: { fontSize: 18, fontWeight: 'bold', marginBottom: 4 },
  description: { fontSize: 14, color: '#666', marginBottom: 4 },
  price: { fontSize: 16, fontWeight: '600', marginBottom: 4 },
  quantity: { fontSize: 14, marginBottom: 8 },
  buttons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: 100,
  },
  footer: {
    marginTop: 20,
    gap: 12,
  },
  orderButton: {
    backgroundColor: '#2196F3',
    padding: 12,
    borderRadius: 6,
    alignItems: 'center',
  },
  orderText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
