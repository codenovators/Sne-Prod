import { Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import ProductCard from "../../components/ProductCard";

export default function Index() {
  return (
    <>
     <Text style={{ color: "#333131"}}>
        Content is in safe area.
      </Text>
      <ProductCard/>
    </>
    
  );
}