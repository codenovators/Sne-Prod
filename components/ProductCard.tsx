import { View, Text, TouchableOpacity } from "react-native";
import { useCart } from "./CartContext";

export default function ProductCard() {
  const { addToCart } = useCart(); // ✅ inside component

  return (
    <View>
      <Text>Cake - R50</Text>

      <TouchableOpacity
  onPress={() =>
    addToCart({
      id: "1",
      name: "Cake",
      price: 50, // ✅ FIX
      quantity: 1,
    })
  }
>
        <Text>Add to Cart</Text>
      </TouchableOpacity>
    </View>
  );
}