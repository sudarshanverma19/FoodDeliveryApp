import React from 'react';
import {
  View,
  Text,
  FlatList,
  Button,
  TouchableOpacity,
  StyleSheet,
  Image,
} from 'react-native';

type CartItem = {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image?: string;         // ✅ add image
  description?: string;   // ✅ add description
};

type CartProps = {
  cartItems: CartItem[] | undefined;
  onQuantityChange: (id: string, quantity: number) => void;
  onCheckout: () => void;
};

export default function Cart({
  cartItems = [],
  onQuantityChange,
  onCheckout,
}: CartProps) {
  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={cartItems}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.itemRow}>
            {item.image ? (
              <Image source={{ uri: item.image }} style={styles.image} />
            ) : null}
            <View style={styles.itemDetails}>
              <Text style={styles.itemName}>{item.name}</Text>
              {item.description ? (
                <Text style={styles.description}>{item.description}</Text>
              ) : null}
              <Text style={styles.price}>
                ₹{item.price} x {item.quantity}
              </Text>
              <View style={styles.quantityControls}>
                <Button
                  title="-"
                  onPress={() =>
                    onQuantityChange(item.id, Math.max(1, item.quantity - 1))
                  }
                />
                <Text style={styles.quantityText}>{item.quantity}</Text>
                <Button
                  title="+"
                  onPress={() => onQuantityChange(item.id, item.quantity + 1)}
                />
              </View>
            </View>
          </View>
        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>Your cart is empty.</Text>
        }
      />
      <View style={styles.footer}>
        <Text style={styles.total}>Total: ₹{totalPrice.toFixed(2)}</Text>
        <TouchableOpacity
          style={styles.checkoutButton}
          onPress={onCheckout}
          disabled={cartItems.length === 0}
        >
          <Text style={styles.checkoutText}>Proceed to Order Summary</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  itemRow: {
    flexDirection: 'row',
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    overflow: 'hidden',
  },
  image: {
    width: 100,
    height: 100,
    resizeMode: 'cover',
  },
  itemDetails: {
    flex: 1,
    paddingHorizontal: 12,
    justifyContent: 'center',
  },
  itemName: { fontWeight: 'bold', fontSize: 16 },
  description: { fontSize: 14, color: '#666', marginVertical: 4 },
  price: { fontSize: 16, fontWeight: '600' },
  quantityControls: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
  },
  quantityText: { marginHorizontal: 8, fontSize: 16 },
  emptyText: {
    textAlign: 'center',
    marginTop: 40,
    fontSize: 16,
    color: 'gray',
  },
  footer: { marginTop: 20 },
  total: { fontSize: 18, fontWeight: 'bold', marginBottom: 10 },
  checkoutButton: {
    backgroundColor: '#2196F3',
    padding: 12,
    borderRadius: 6,
    alignItems: 'center',
  },
  checkoutText: { color: 'white', fontSize: 16, fontWeight: 'bold' },
});
