import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  TextInput,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useCart } from "./CartContext";
export default function AppHeader() {
  const router = useRouter();

  const { cart } = useCart();

  const totalItems = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* LEFT */}
        <TouchableOpacity onPress={() => console.log("Menu")}>
          <Ionicons name="menu" size={26} color="#fff" />
        </TouchableOpacity>

        {/* CENTER - SEARCH */}
        <View style={styles.searchBox}>
          <Ionicons name="location-outline" size={16} color="#555" />
          <TextInput
            placeholder="Enter Address"
            placeholderTextColor="#777"
            style={styles.input}
          />
        </View>

        {/* RIGHT */}
        <TouchableOpacity onPress={() => router.push("/cart")}>
          <View>
            <Ionicons name="cart" size={26} color="#fff" />

            {totalItems > 0 && (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{totalItems}</Text>
              </View>
            )}
          </View>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: "#f6339a",
    height:100,
  },
  container: {
    height: 60,
    paddingHorizontal: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 10, // 👈 helps spacing
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#fff",
  },
  searchBox: {
    flex: 1, // 👈 THIS is key (fills space)
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 20,
    paddingHorizontal: 10,
    height: 40,
  },
  input: {
    marginLeft: 6,
    flex: 1,
    fontSize: 15,
    fontWeight:'500'
  },
    badge: {
    position: "absolute",
    right: -6,
    top: -4,
    backgroundColor: "red",
    borderRadius: 10,
    paddingHorizontal: 5,
    paddingVertical: 1,
  },
  badgeText: {
    color: "#fff",
    fontSize: 10,
    fontWeight: "bold",
  },
});