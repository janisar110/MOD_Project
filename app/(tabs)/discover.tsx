import Header from "@/components/Header";
import { Text, View } from "react-native";
export default function Discover() {
  return (
     <View className="flex-1 bg-white">
          <Header />
          <View className="flex-1 items-center justify-center">
            <Text className="text-3xl">Discover Screen</Text>
          </View>
        </View>
  );
}
