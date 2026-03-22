import { Drawer } from "expo-router/drawer";
import { Ionicons } from "@expo/vector-icons";
import AppHeader from "../../components/AppHeader";

export default function DrawerLayout() {
  return (
    <Drawer
      screenOptions={{
        header: () => <AppHeader />,
      }}
    >
      <Drawer.Screen
        name="(tabs)"
        options={{
          drawerLabel: "Home",
          title: "Home",
          drawerIcon: ({ color, size }: { color: string; size: number }) => (
            <Ionicons name="home" size={size} color={color} />
          ),
        }}
      />

      <Drawer.Screen
        name="products"
        options={{
          drawerLabel: "Products",
          title: "Products",
          drawerIcon: ({ color, size }: { color: string; size: number }) => (
            <Ionicons name="grid" size={size} color={color} />
          ),
        }}
      />

      <Drawer.Screen
        name="checkout"
        options={{
          drawerLabel: "Checkout",
          title: "Checkout",
          drawerIcon: ({ color, size }: { color: string; size: number }) => (
            <Ionicons name="card" size={size} color={color} />
          ),
        }}
      />

      <Drawer.Screen
        name="order-success"
        options={{
          title: "Order Success",
          drawerItemStyle: { display: "none" },
        }}
      />
    </Drawer>
  );
}