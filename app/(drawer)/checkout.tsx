 import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useCart } from "../../components/CartContext";
import { useState } from "react";
import { useOrders } from "../../components/OrderContext";
import { useRouter } from "expo-router";
import { useUser } from "../../components/UserContext";

import { useEffect } from "react";



export default function CheckoutScreen() {

  const { user } = useUser();
const { cart, clearCart } = useCart();
const { addOrder } = useOrders();
const router = useRouter();
  const [address, setAddress] = useState(user.address);
useEffect(() => {
  setAddress(user.address);
}, [user.address]);

  const delFee = cart.length === 0 ? 0 : 20;

  const total = cart.reduce(
    (sum, item) => sum + item.quantity * item.price,
    0
  );

  const grandTotal = total + delFee;

  const handleOrder = () => {
  if (!address) {
    Alert.alert("Error", "Please enter delivery address");
    return;
  }

  if (cart.length === 0) {
    Alert.alert("Error", "Your cart is empty");
    return;
  }

  const newOrder = {
    id: Date.now().toString(),
    items: cart,
    total: grandTotal,
    address,
  };


clearCart();
router.replace({
  pathname: "/order-success",
  params: {
    order: JSON.stringify(newOrder),
  },
});
};

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Checkout 🧾</Text>

      {/* ADDRESS */}
      <Text style={styles.label}>Delivery Address</Text>
      <TextInput
        placeholder="Enter your address"
        value={address}
        onChangeText={setAddress}
        style={styles.input}
      />

      {/* ORDER SUMMARY */}
      <Text style={styles.label}>Order Summary</Text>

      {cart.map((item) => (
        <View key={item.id} style={styles.item}>
          <Text>
            {item.name} x{item.quantity}
          </Text>
          <Text>R{item.price * item.quantity}</Text>
        </View>
      ))}

      {/* TOTALS */}
      <View style={styles.footer}>
        <View style={styles.row}>
          <Text>Subtotal</Text>
          <Text>R{total}</Text>
        </View>

        <View style={styles.row}>
          <Text>Delivery</Text>
          <Text>R{delFee}</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.total}>Total</Text>
          <Text style={styles.total}>R{grandTotal}</Text>
        </View>
      </View>

      {/* PLACE ORDER */}
      <TouchableOpacity style={styles.button} onPress={handleOrder}>
        <Text style={styles.buttonText}>
          Place Order • R{grandTotal}
        </Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 15,
  },
  label: {
    marginTop: 15,
    marginBottom: 5,
    fontWeight: "600",
  },
  input: {
    backgroundColor: "#f2f2f2",
    borderRadius: 10,
    padding: 10,
  },
  item: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 5,
  },
  footer: {
    marginTop: 20,
    borderTopWidth: 1,
    borderColor: "#eee",
    paddingTop: 10,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 3,
  },
  total: {
    fontWeight: "bold",
    fontSize: 16,
  },
  button: {
    marginTop: "auto",
    backgroundColor: "#f6339a",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
});