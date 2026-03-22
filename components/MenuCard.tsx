import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ImageSourcePropType,
} from "react-native";

type MenuItem = {
  id: number;
  name: string;
  image: ImageSourcePropType;
};

type Props = {
  item: MenuItem;
};

export default function MenuCard({ item }: Props) {
  return (
    <TouchableOpacity activeOpacity={0.7} style={styles.card}>
      <View style={styles.imageContainer}>
        <Image source={item.image} style={styles.image} resizeMode="contain" />
      </View>

      <Text style={styles.title}>{item.name}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    alignItems: "center",
    width: 90,
  },
  imageContainer: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 12,
    elevation: 2,
  },
  image: {
    width: 64,
    height: 64,
  },
  title: {
    marginTop: 8,
    fontSize: 14,
    fontWeight: "500",
    textAlign: "center",
    color: "#111",
  },
});