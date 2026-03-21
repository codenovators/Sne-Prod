import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { CartProvider } from "../components/CartContext";
import { OrderProvider } from "../components/OrderContext";
import AppHeader from "../components/AppHeader";
import { UserProvider } from "../components/UserContext";
export default function RootLayout() {
  return (
    <UserProvider>
 <OrderProvider>
      <CartProvider>
        <StatusBar style="light" />

        <Stack>
          <Stack.Screen
            name="(tabs)"
            options={{
              header: () => <AppHeader />,
            }}
          />

          <Stack.Screen
            name="checkout"
            options={{
              header: () => <AppHeader />,
            }}
          />

          
        </Stack>
      </CartProvider>
    </OrderProvider>
    </UserProvider>
   
  );
}