import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import MenuCard from "../../../components/MenuCard";

export default function Menu() {
  const menuItems = [
    {
      id: 1,
      name: "Cake Slices",
      image: require("../assets/img/bigSlice.png"),
    },
    {
      id: 2,
      name: "Premium Cakes",
      image: require("../assets/img/pre-cake.png"),
    },
    {
      id: 3,
      name: "Custard",
      image: require("../assets/img/curstard.png"),
    },
    {
      id: 4,
      name: "Scones",
      image: require("../assets/img/1.png"),
    },
    {
      id: 5,
      name: "Specials",
      image: require("../assets/img/cake-f.png"),
    },
  ];

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* LOCATION HEADER */}
      <View style={styles.header}>
        <View style={styles.locationRow}>
          <Ionicons name="location-sharp" size={20} color="#ec4899" />
        </View>

        <TouchableOpacity>
          <Ionicons name="search" size={22} color="#000" />
        </TouchableOpacity>
      </View>

      {/* CATEGORY SCROLLER */}
      <View style={styles.section}>
        <Text style={styles.title}>What Do You Crave?</Text>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.horizontalList}
        >
          {menuItems.map((item) => (
            <MenuCard key={item.id} item={item} />
          ))}
        </ScrollView>
      </View>

      {/* PROMO SCROLLER */}
      <View style={styles.section}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.horizontalList}
        >
          <Image
            source={require("../assets/img/promo.png")}
            style={styles.promoImage}
            resizeMode="cover"
          />

          <Image
            source={require("../assets/img/promo2.png")}
            style={styles.promoImage}
            resizeMode="cover"
          />
        </ScrollView>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 16,
    flex: 1,
    backgroundColor: "#fff",
  },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: "#fff",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    elevation: 2, // Android shadow
    shadowColor: "#000", // iOS shadow
    shadowOpacity: 0.08,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  locationRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  section: {
    paddingHorizontal: 16,
    marginTop: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    marginBottom: 16,
    color: "#111",
  },
  horizontalList: {
    gap: 20,
    paddingBottom: 8,
  },
  promoImage: {
    width: 288,
    height: 160,
    borderRadius: 24,
  },
});