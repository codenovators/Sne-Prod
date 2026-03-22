import React, { useMemo, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useCart } from "../../components/CartContext";

const { width } = Dimensions.get("window");

const imageMap: Record<string, any[]> = {
  bigSlice: [require("../../assets/img/bigSlice.png")],
  preCake: [require("../../assets/img/pre-cake.png")],
  custard: [require("../../assets/img/curstard.png")],
  scones: [require("../../assets/img/1.png")],
  specials: [require("../../assets/img/cake-f.png")],
  vanilla1: [require("../../assets/img/VanillaCake/vanila1.png")],
  red1: [require("../../assets/img/RedVelvet/red1.png")],
};

export default function ProductDetails() {
  const router = useRouter();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [selectedType, setSelectedType] = useState<"Standard" | "Large">(
    "Standard"
  );

  const params = useLocalSearchParams<{
    id: string;
    name: string;
    price: string;
    description: string;
    imageKey: string;
  }>();

  const id = Array.isArray(params.id) ? params.id[0] : params.id ?? "";
  const name = Array.isArray(params.name) ? params.name[0] : params.name ?? "";
  const price = Array.isArray(params.price)
    ? params.price[0]
    : params.price ?? "R0.00";
  const description = Array.isArray(params.description)
    ? params.description[0]
    : params.description ?? "Freshly baked and delicious.";
  const imageKey = Array.isArray(params.imageKey)
    ? params.imageKey[0]
    : params.imageKey ?? "";

  const productImages = useMemo(() => {
    if (!imageKey) {
      return [require("../../assets/img/bigSlice.png")];
    }
    return imageMap[imageKey] || [require("../../assets/img/bigSlice.png")];
  }, [imageKey]);

  const basePrice = useMemo(() => {
    const cleaned = String(price).replace("R", "").replace(",", "").trim();
    const parsed = Number(cleaned);
    return Number.isNaN(parsed) ? 0 : parsed;
  }, [price]);

  const unitPrice = selectedType === "Large" ? 300 : basePrice;
  const totalPrice = unitPrice * quantity;

  const increaseQty = () => setQuantity((prev) => prev + 1);

  const decreaseQty = () => {
    if (quantity > 1) {
      setQuantity((prev) => prev - 1);
    }
  };

  const handleAddToCart = () => {
    addToCart({
      id: selectedType === "Large" ? `${id}-large` : String(id),
      name: selectedType === "Large" ? `${name} (Large)` : String(name),
      price: unitPrice,
      quantity,
    });

    router.push("/checkout");
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.root}>
        <ScrollView
          style={styles.container}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.topRow}>
            <TouchableOpacity
              style={styles.iconBtn}
              onPress={() => router.back()}
            >
              <Ionicons name="arrow-back" size={20} color="#fff" />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.iconBtn}
              onPress={() => router.back()}
            >
              <Ionicons name="close" size={22} color="#fff" />
            </TouchableOpacity>
          </View>

          <ScrollView
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            style={styles.imageSlider}
          >
            {productImages.map((img, index) => (
              <Image key={index} source={img} style={styles.productImage} />
            ))}
          </ScrollView>

          {productImages.length > 1 && (
            <View style={styles.dotsRow}>
              {productImages.map((_, index) => (
                <View key={index} style={styles.dot} />
              ))}
            </View>
          )}

          <Text style={styles.price}>R{unitPrice.toFixed(2)}</Text>
          <Text style={styles.title}>{name}</Text>
          <Text style={styles.description}>{description}</Text>

          <Text style={styles.sectionTitle}>Choose type</Text>

          <View style={styles.optionBox}>
            <TouchableOpacity
              style={styles.optionItem}
              onPress={() => setSelectedType("Standard")}
            >
              <View
                style={[
                  styles.radio,
                  selectedType === "Standard" && styles.radioActive,
                ]}
              />
              <View>
                <Text style={styles.optionText}>Standard</Text>
                <Text style={styles.optionPrice}>{price}</Text>
              </View>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.optionItem, styles.lastOptionItem]}
              onPress={() => setSelectedType("Large")}
            >
              <View
                style={[
                  styles.radio,
                  selectedType === "Large" && styles.radioActive,
                ]}
              />
              <View>
                <Text style={styles.optionText}>Large</Text>
                <Text style={styles.optionPrice}>R300.00</Text>
              </View>
            </TouchableOpacity>
          </View>

          <Text style={styles.sectionTitle}>
            Would you like to remove anything?
          </Text>

          <View style={styles.removeBox}>
            <Text style={styles.removeText}>No removals selected</Text>
          </View>

          <View style={{ height: 120 }} />
        </ScrollView>

        <View style={styles.bottomBar}>
          <View style={styles.qtyBox}>
            <TouchableOpacity style={styles.qtyBtn} onPress={decreaseQty}>
              <Ionicons name="remove" size={18} color="#fff" />
            </TouchableOpacity>

            <Text style={styles.qtyText}>{quantity}</Text>

            <TouchableOpacity style={styles.qtyBtn} onPress={increaseQty}>
              <Ionicons name="add" size={18} color="#fff" />
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.addBtn} onPress={handleAddToCart}>
            <Text style={styles.addBtnText}>
              Add to cart • R{totalPrice.toFixed(2)}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#11181f",
  },
  root: {
    flex: 1,
    backgroundColor: "#11181f",
  },
  container: {
    flex: 1,
    paddingHorizontal: 16,
  },
  topRow: {
    marginTop: 10,
    marginBottom: 16,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  iconBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: "#3a4048",
    justifyContent: "center",
    alignItems: "center",
  },
  imageSlider: {
    marginBottom: 14,
  },
  productImage: {
    width: width - 32,
    height: 260,
    borderRadius: 18,
    resizeMode: "cover",
    backgroundColor: "#fff",
    marginRight: 12,
  },
  dotsRow: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 6,
    marginBottom: 12,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#6fd3ff",
    opacity: 0.8,
  },
  price: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 8,
  },
  title: {
    color: "#fff",
    fontSize: 34,
    fontWeight: "800",
    marginBottom: 12,
  },
  description: {
    color: "#f1f1f1",
    fontSize: 15,
    lineHeight: 24,
    marginBottom: 18,
  },
  sectionTitle: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 12,
  },
  optionBox: {
    borderWidth: 1,
    borderColor: "#39424d",
    borderRadius: 14,
    overflow: "hidden",
    marginBottom: 24,
  },
  optionItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#39424d",
  },
  lastOptionItem: {
    borderBottomWidth: 0,
  },
  radio: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 2,
    borderColor: "#8a8f98",
  },
  radioActive: {
    borderColor: "#6fd3ff",
    backgroundColor: "#6fd3ff",
  },
  optionText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "500",
  },
  optionPrice: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "700",
    marginTop: 2,
  },
  removeBox: {
    borderWidth: 1,
    borderColor: "#39424d",
    borderRadius: 14,
    padding: 16,
  },
  removeText: {
    color: "#c8c8c8",
    fontSize: 15,
  },
  bottomBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: "#11181f",
    borderTopWidth: 1,
    borderTopColor: "#2b3138",
    gap: 12,
  },
  qtyBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#2c333b",
    borderRadius: 14,
    paddingHorizontal: 8,
    paddingVertical: 6,
  },
  qtyBtn: {
    width: 30,
    height: 30,
    borderRadius: 8,
    backgroundColor: "#454d57",
    justifyContent: "center",
    alignItems: "center",
  },
  qtyText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
    marginHorizontal: 14,
  },
  addBtn: {
    flex: 1,
    backgroundColor: "#6fd3ff",
    paddingHorizontal: 22,
    paddingVertical: 14,
    borderRadius: 24,
    alignItems: "center",
  },
  addBtnText: {
    color: "#111",
    fontSize: 16,
    fontWeight: "700",
  },
});