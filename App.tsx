import "./global.css";
import { Text, View, ScrollView, Alert, SafeAreaView, StatusBar } from "react-native";
import ProductCard from "./components/ProductCard";
import products from "./data"; 

export default function App() {
  return (
    <SafeAreaView className="flex-1 bg-amber-50">
      <StatusBar barStyle="dark-content" backgroundColor="#fef3c7" />
      
      <View className="p-5 border-b-4 border-amber-700 bg-amber-900 shadow-xl rounded-b-lg"> 
        <Text className="text-4xl font-extrabold text-center text-amber-200 tracking-wider">
          Manga Library 
        </Text>
        <Text className="text-base text-center text-amber-400 mt-1 font-medium">
          คอลเลกชันการ์ตูนยอดฮิตแห่งยุค!
        </Text>
      </View>

      <ScrollView className="flex-1 p-4 pt-6">
        {products.map((p) => (
          <ProductCard
            key={p.id} 
            product={p} 
            onPress={() => Alert.alert(
              p.name, 
              `📚 รายละเอียด: ${p.description}\n\n💸 ราคา: ฿${p.price.toFixed(2)}`,
              [{ text: "อ่านต่อ/ซื้อ" }] 
            )}
          />
        ))}
        <View className="h-20"/> 
      </ScrollView>
    </SafeAreaView>
  );
}