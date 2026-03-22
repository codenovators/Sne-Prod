import {
  View,
  Text,
  StyleSheet,
  FlatList,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useOrders } from "../../../components/OrderContext";

export default function OrdersScreen() {
  const { orders } = useOrders();

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Your Orders 📦</Text>

      {orders.length === 0 ? (
        <Text style={styles.empty}>No orders yet</Text>
      ) : (
        <FlatList
          data={orders}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Text style={styles.orderId}>
                Order #{item.id.slice(-5)}
              </Text>

              {/* ITEMS */}
              {item.items.map((product: any, index: number) => (
                <Text key={index} style={styles.item}>
                  {product.name} x{product.quantity}
                </Text>
              ))}

              {/* ADDRESS */}
              <Text style={styles.address}>
                📍 {item.address}
              </Text>

              {/* TOTAL */}
              <Text style={styles.total}>
                Total: R{item.total}
              </Text>
              
            </View>
          )}
        />
      )}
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
  empty: {
    textAlign: "center",
    marginTop: 50,
    color: "gray",
  },
  card: {
    backgroundColor: "#f9f9f9",
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },
  orderId: {
    fontWeight: "bold",
    marginBottom: 5,
  },
  item: {
    color: "#333",
  },
  address: {
    marginTop: 5,
    color: "gray",
  },
  total: {
    marginTop: 8,
    fontWeight: "bold",
  },
});