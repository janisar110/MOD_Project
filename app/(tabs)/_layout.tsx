import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { Tabs } from "expo-router";
import { View } from "react-native";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "#fff",
        tabBarInactiveTintColor: "#d1d1d1",
        tabBarBackground: () => (
          <LinearGradient
            colors={["#2C3666", "#8E44EE"]}
            start={{ x: 1, y: 1 }}
            end={{ x: 1, y: 0 }}
            style={{ flex: 1 }}
          />
        ),
        tabBarStyle: {
          borderTopWidth: 0,
          elevation: 0,
          backgroundColor: "transparent",
          height: 100,
          paddingTop: 15,
          paddingBottom: 10,
        },
        tabBarItemStyle: {
          justifyContent: "center",
          alignItems: "center",
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: "600",
          marginTop: 2,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home-outline" color={color} size={size} />
          ),
        }}
      />

      <Tabs.Screen
        name="discover"
        options={{
          title: "Discover",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="compass-outline" color={color} size={size} />
          ),
        }}
      />

      {/* Center Complaint Tab with Gradient Circle */}
      <Tabs.Screen
        name="complaint"
        options={{
          title: "Complaint",
          tabBarIcon: ({ focused, size }) => (
            <View
              style={{
                bottom: 30,
                width: 70,
                height: 70,
                borderRadius: 40,
                overflow: "hidden", // to apply gradient inside circle
                justifyContent: "center",
                alignItems: "center",
                shadowColor: "#000",
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.3,
                shadowRadius: 4,
                elevation: 6,
              }}
            >
              <LinearGradient
                colors={["#3b3b98", "#6c5ccc"]} // darker version of tab gradient
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={{
                  width: "100%",
                  height: "100%",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <Ionicons
                  name="document-text-outline"
                  color="#fff"
                  size={size + 6}
                />
              </LinearGradient>
            </View>
          ),
        }}
      />

      <Tabs.Screen
        name="my-billing"
        options={{
          title: "My Billing",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="receipt-outline" color={color} size={size} />
          ),
        }}
      />

      <Tabs.Screen
        name="accounts"
        options={{
          title: "Accounts",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="person-outline" color={color} size={size} />
          ),
        }}
      />
    </Tabs>
  );
}
