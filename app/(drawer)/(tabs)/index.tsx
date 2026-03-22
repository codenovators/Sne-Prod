import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
} from "react-native";
import { useRouter } from "expo-router";
import MenuCard from "../../../components/MenuCard";

export default function Menu() {
  const router = useRouter();

  const menuItems = [
    {
      id: 1,
      name: "Cake Slices",
      image: require("../../../assets/img/bigSlice.png"),
      imageKey: "bigSlice",
      price: "R112.90",
      description: "Soft and delicious cake slices made fresh for every craving.",
    },
    {
      id: 2,
      name: "Premium Cakes",
      image: require("../../../assets/img/pre-cake.png"),
      imageKey: "preCake",
      price: "R250.00",
      description: "Beautiful premium cakes for birthdays and celebrations.",
    },
    {
      id: 3,
       name: "Scones",
      image: require("../../../assets/img/1.png"),
      imageKey: "scones",
      price: "R45.00",
      description: "Freshly baked scones, soft inside and golden outside.",
      
    },
    {
      id: 4,
     name: "Custard",
      image: require("../../../assets/img/curstard.png"),
      imageKey: "custard",
      price: "R89.90",
      description: "Smooth and creamy custard dessert with rich flavour.",
    },
    {
      id: 5,
      name: "Specials",
      image: require("../../../assets/img/cake-f.png"),
      imageKey: "specials",
      price: "R139.90",
      description: "Special menu picks with the best value and flavour.",
    },
  ];

  const popularItems = [
    {
      id: 101,
      name: "Vanilla Cake",
      image: require("../../../assets/img/VanillaCake/vanila1.png"),
      imageKey: "vanilla1",
      price: "R50.00",
      description: "Rich vanilla cake made with soft layers and smooth frosting.",
    },
    {
      id: 102,
      name: "Red Velvet",
      image: require("../../../assets/img/RedVelvet/red1.png"),
      imageKey: "red1",
      price: "R50.00",
      description: "Moist red velvet cake with creamy frosting and premium finish.",
    },
    {
      id: 103,
      name: "Custard Treat",
      image: require("../../../assets/img/curstard.png"),
      imageKey: "custard",
      price: "R50.00",
      description: "Creamy custard dessert, chilled and ready to enjoy.",
    },
  ];

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.section}>
        <Text style={styles.title}>What Do You Crave?</Text>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.horizontalList}
        >
          {menuItems.map((item) => (
            <TouchableOpacity
              key={item.id}
              activeOpacity={0.85}
              onPress={() =>
                router.push({
                  pathname: "/product/[id]",
                  params: {
                    id: String(item.id),
                    name: item.name,
                    price: item.price,
                    description: item.description,
                    imageKey: item.imageKey,
                  },
                })
              }
            >
              <MenuCard item={item} />
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <View style={styles.section}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.horizontalList}
        >
          <Image
            source={require("../../../assets/img/promo.png")}
            style={styles.promoImage}
            resizeMode="cover"
          />
          <Image
            source={require("../../../assets/img/promo2.png")}
            style={styles.promoImage}
            resizeMode="cover"
          />
        </ScrollView>
      </View>

      <View style={styles.section}>
        <View style={styles.popularHeader}>
          <Text style={styles.popularTitle}>Popular</Text>
          <TouchableOpacity>
            <Text style={styles.seeAll}>See all</Text>
          </TouchableOpacity>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.horizontalList}
        >
          {popularItems.map((item) => (
           <TouchableOpacity
  key={item.id}
  style={styles.popularCard}
  activeOpacity={0.85}
  onPress={() =>
    router.push(
      `/product/${item.id}?name=${encodeURIComponent(item.name)}&price=${encodeURIComponent(item.price)}&description=${encodeURIComponent(item.description)}&imageKey=${encodeURIComponent(item.imageKey)}`
    )
  }
>
  <Image source={item.image} style={styles.popularImage} />
  <Text style={styles.popularName}>{item.name}</Text>
  <Text style={styles.popularPrice}>{item.price}</Text>
</TouchableOpacity>
          ))}
        </ScrollView>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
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
  popularHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  popularTitle: {
    fontSize: 24,
    fontWeight: "700",
    color: "#111",
  },
  seeAll: {
    fontSize: 14,
    fontWeight: "600",
    color: "#ff4d8d",
  },
  popularCard: {
    width: 170,
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 10,
    marginRight: 8,
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  popularImage: {
    width: "100%",
    height: 120,
    borderRadius: 16,
    marginBottom: 10,
  },
  popularName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111",
  },
  popularPrice: {
    fontSize: 15,
    fontWeight: "700",
    color: "#ff4d8d",
    marginTop: 4,
  },
});