import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useCart } from "../../../components/CartContext";
import { useRouter } from "expo-router";

export default function CartScreen() {
  const { cart, increaseQty, decreaseQty, removeFromCart } = useCart();
  const router = useRouter();

  // ✅ TOTAL
  const total = cart.reduce(
    (sum, item) => sum + item.quantity * item.price,
    0
  );

  // ✅ DELIVERY LOGIC (free over R200)
  const delFee = cart.length === 0 ? 0 : total > 200 ? 0 : 35;
  const grandTotal = total + delFee;

  // ✅ FORMAT MONEY
  const format = (num: number) => `R${num.toFixed(2)}`;

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Your Cart 🛒</Text>

      {cart.length === 0 ? (
        // ✅ EMPTY STATE
        <View style={styles.emptyWrap}>
          <Text style={styles.empty}>Your cart is empty 🧁</Text>

          <TouchableOpacity
            style={styles.shopBtn}
            onPress={() => router.push("/")}
          >
            <Text style={styles.shopText}>Start Shopping</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={cart}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingBottom: 140 }} // ✅ FIX OVERLAP
          renderItem={({ item }) => (
            <View style={styles.item}>
              <View>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.price}>{format(item.price)}</Text>
              </View>

              <View style={styles.controls}>
                <TouchableOpacity onPress={() => decreaseQty(item.id)}>
                  <Text style={styles.btn}>➖</Text>
                </TouchableOpacity>

                <Text style={styles.qty}>{item.quantity}</Text>

                <TouchableOpacity onPress={() => increaseQty(item.id)}>
                  <Text style={styles.btn}>➕</Text>
                </TouchableOpacity>

                <TouchableOpacity onPress={() => removeFromCart(item.id)}>
                  <Text style={styles.remove}>❌</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        />
      )}

      {/* ✅ FOOTER */}
      {cart.length > 0 && (
        <View style={styles.footer}>
          <View style={styles.row}>
            <Text>Subtotal</Text>
            <Text>{format(total)}</Text>
          </View>

          <View style={styles.row}>
            <Text>Delivery Fee</Text>
            <Text>{format(delFee)}</Text>
          </View>

          {/* ✅ UPSELL MESSAGE */}
          {total < 200 && total > 0 && (
            <Text style={styles.notice}>
              Spend {format(200 - total)} more for FREE delivery 🚚
            </Text>
          )}

          <View style={styles.row}>
            <Text style={styles.gtotal}>Total</Text>
            <Text style={styles.gtotal}>{format(grandTotal)}</Text>
          </View>

          {/* ✅ CHECKOUT */}
          <TouchableOpacity
            style={styles.checkoutBtn}
            onPress={() => router.push("/checkout")}
          >
            <Text style={styles.checkoutText}>
              Checkout • {format(grandTotal)}
            </Text>
          </TouchableOpacity>
        </View>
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

  // EMPTY
  emptyWrap: {
    alignItems: "center",
    marginTop: 50,
  },
  empty: {
    color: "gray",
  },
  shopBtn: {
    marginTop: 12,
    backgroundColor: "#f6339a",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  shopText: {
    color: "#fff",
    fontWeight: "bold",
  },

  // ITEMS
  item: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderColor: "#eee",
  },
  name: {
    fontSize: 16,
    fontWeight: "500",
  },
  price: {
    color: "gray",
    marginTop: 2,
  },

  // CONTROLS
  controls: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  btn: {
    fontSize: 16,
    backgroundColor: "#f2f2f2",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 6,
  },
  qty: {
    fontSize: 16,
    fontWeight: "bold",
  },
  remove: {
    marginLeft: 10,
    color: "red",
  },

  // FOOTER
  footer: {
    marginTop: "auto",
    paddingTop: 15,
    borderTopWidth: 1,
    borderColor: "#eee",
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 4,
  },
  gtotal: {
    fontWeight: "bold",
    fontSize: 16,
  },
  notice: {
    color: "gray",
    fontSize: 12,
    marginVertical: 6,
  },

  // BUTTON
  checkoutBtn: {
    marginTop: 15,
    backgroundColor: "#f6339a",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
  },
  checkoutText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});