import React, { useRef } from "react";
import {
  View,
  Text,
  FlatList,
  Dimensions,
  TouchableOpacity,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import Header from "@/components/Header";

const { width } = Dimensions.get("window");

const cards = [
  {
    id: "1",
    title: "Amount Payable",
    value: "2,956.00 PKR",
    subtext: "Due Date: 21-Nov-2025",
  },
  {
    id: "2",
    title: "Current Month Units",
    value: "280",
    subtext: "21°C Avg Temp",
  },
  {
    id: "3",
    title: "Last Month Units",
    value: "305",
    subtext: "19°C Avg Temp",
  },
];

export default function HomeScreen() {
  const flatListRef = useRef(null);

  return (
    <View className="flex-1 bg-white ">
      {/* App Header */}
      <Header />

      {/* Hero Section (User Info) */}
      <LinearGradient
        colors={["#2C3666", "#8E44EE"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{
          paddingVertical: 40,
          borderRadius: 15,
          marginTop: 60,
          width: "90%",
          justifyContent: "center",
          alignItems: "center",
          marginHorizontal: "auto",
        }}
      >
        <Text className="text-white text-2xl font-semibold">Janisar & Imsil Nadeem</Text>
        <Text className="text-gray-200 mt-1 text-sm">CSC-23S-274 & CSC-23S-267</Text>
      </LinearGradient>

      {/* Carousel Section */}
      <View style={{ marginTop: 25, alignItems: "center" }}>
        <FlatList
          data={cards}
          keyExtractor={(item) => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          snapToInterval={width * 0.85}
          decelerationRate="fast"
          contentContainerStyle={{
            paddingHorizontal: (width - width * 0.85) / 2, // centers items horizontally
          }}
          renderItem={({ item }) => (
            <View
              style={{
                width: width * 0.85,
                backgroundColor: "#F5F5F5",
                borderRadius: 16,
                padding: 20,
                marginRight: 15,
                shadowColor: "#000",
                shadowOpacity: 0.1,
                shadowRadius: 4,
                elevation: 3,
                alignItems: "center", // centers text inside card
              }}
            >
              <Text className="text-lg font-semibold text-[#2C3666] text-center">
                {item.title}
              </Text>
              <Text className="text-2xl font-bold text-[#8E44EE] mt-2 text-center">
                {item.value}
              </Text>
              <Text className="text-gray-500 mt-2 text-center">
                {item.subtext}
              </Text>
            </View>
          )}
        />
      </View>

      {/* Power Status Section */}
      <View className="flex-1 items-center mt-10 px-6 w-full">
        <TouchableOpacity className="mt-6">
          <LinearGradient
            colors={["#2C3666", "#8E44EE"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={{
              paddingHorizontal:20,
              paddingVertical:20,
              borderRadius:100,
            }}
          >
            <Ionicons name="power" size={80} color="white" />
          </LinearGradient>
        </TouchableOpacity>
        <Text className="text-lg font-semibold mt-3 text-[#2C3666]">
          CURRENT POWER STATUS
        </Text>
        <Text className="text-green-500 text-2xl font-bold mt-1">ON</Text>

        <TouchableOpacity className="mt-6 bg-[#8E44EE] px-6 py-3 rounded-full">
          <Text className="text-white font-semibold text-center">
            Tap Power Button if You Are Experiencing Outage
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
