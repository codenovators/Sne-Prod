import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { CartProvider } from "../components/CartContext";
import { OrderProvider } from "../components/OrderContext";
import { UserProvider } from "../components/UserContext";

export default function RootLayout() {
  return (
    <UserProvider>
      <OrderProvider>
        <CartProvider>
          <StatusBar style="light" />
          <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="(drawer)" />
            <Stack.Screen name="product/[id]" />
          </Stack>
        </CartProvider>
      </OrderProvider>
    </UserProvider>
  );
}