import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";

export default function OrderSuccess() {
  const router = useRouter();
  const { order } = useLocalSearchParams();

  // ✅ Safe parsing
  let parsedOrder = null;
  try {
    parsedOrder = order ? JSON.parse(order as string) : null;
  } catch (e) {
    console.log("Order parse error:", e);
  }

  // ✅ Status system
  const statuses = [
    "Preparing ⏳",
    "On the way 🚗",
    "Delivered ✅",
  ];

  const [statusIndex, setStatusIndex] = useState(0);

  // ✅ Interval-based update
  useEffect(() => {
    const interval = setInterval(() => {
      setStatusIndex((prev) => {
        if (prev < statuses.length - 1) {
          return prev + 1;
        } else {
          clearInterval(interval);
          return prev;
        }
      });
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const status = statuses[statusIndex];

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.emoji}>🎉</Text>

      <Text style={styles.title}>Order Placed!</Text>

      {parsedOrder && (
        <View style={styles.card}>
          {/* ITEMS */}
          {parsedOrder.items.map((item: any, index: number) => (
            <Text key={index}>
              {item.name} x{item.quantity}
            </Text>
          ))}

          {/* ADDRESS */}
          <Text style={styles.address}>
            📍 {parsedOrder.address}
          </Text>

          {/* TOTAL */}
          <Text style={styles.total}>
            Total: R{parsedOrder.total}
          </Text>

          {/* STATUS */}
          <Text style={styles.label}>Order Status</Text>
          <Text style={styles.status}>{status}</Text>
        </View>
      )}

      {/* BUTTON */}
      <TouchableOpacity
        style={[
          styles.button,
          status !== "Delivered ✅" && { opacity: 0.6 },
        ]}
        disabled={status !== "Delivered ✅"}
        onPress={() => router.replace("/")}
      >
        <Text style={styles.buttonText}>Back to Home</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#fff",
  },
  emoji: {
    fontSize: 60,
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
  },
  card: {
    marginTop: 20,
    padding: 15,
    backgroundColor: "#f9f9f9",
    borderRadius: 10,
    width: "100%",
  },
  address: {
    marginTop: 10,
    color: "gray",
  },
  total: {
    marginTop: 10,
    fontWeight: "bold",
  },
  label: {
    marginTop: 10,
    color: "gray",
  },
  status: {
    marginTop: 5,
    fontSize: 16,
    fontWeight: "bold",
    color: "#f6339a",
  },
  button: {
    marginTop: 30,
    backgroundColor: "#f6339a",
    paddingVertical: 14,
    paddingHorizontal: 30,
    borderRadius: 10,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },
});