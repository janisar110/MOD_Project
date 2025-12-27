import "@/global.css";
import { Ionicons } from "@expo/vector-icons";
import {
  DrawerContentScrollView,
  DrawerItem,
  DrawerItemList,
} from "@react-navigation/drawer";
import { LinearGradient } from "expo-linear-gradient";
import { Drawer } from "expo-router/drawer";
import { Image, Text, View } from "react-native";

export default function Layout() {
  return (
    <Drawer
      drawerContent={(props) => <CustomDrawerContent {...props} />}
      screenOptions={{
        headerShown: false,
        drawerActiveTintColor: "#ffffff", // Gold highlight (same as tabs)
        drawerInactiveTintColor: "#e0e0e0",
        drawerStyle: {
          backgroundColor: "transparent",
        },
      }}
    >
      <Drawer.Screen
        name="(tabs)"
        options={{
          title: "Home",
          drawerIcon: ({ color, size }) => (
            <Ionicons name="home-outline" color={color} size={size} />
          ),
        }}
      />
      <Drawer.Screen
        name="profile"
        options={{
          title: "Profile",
          drawerIcon: ({ color, size }) => (
            <Ionicons name="person-circle-outline" color={color} size={size} />
          ),
        }}
      />
      <Drawer.Screen
        name="notifications"
        options={{
          title: "Notifications",
          drawerIcon: ({ color, size }) => (
            <Ionicons name="notifications" color={color} size={size} />
          ),
        }}
      />
      <Drawer.Screen
        name="help"
        options={{
          title: "Help",
          drawerIcon: ({ color, size }) => (
            <Ionicons name="help-circle-outline" color={color} size={size} />
          ),
        }}
      />
      <Drawer.Screen
        name="settings"
        options={{
          title: "Settings",
          drawerIcon: ({ color, size }) => (
            <Ionicons name="settings-outline" color={color} size={size} />
          ),
        }}
      />
    </Drawer>
  );
}

function CustomDrawerContent(props: any) {
  return (
    <LinearGradient
      colors={["#2C3666", "#8E44EE"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={{ flex: 1 }}
    >
      <DrawerContentScrollView
        {...props}
        contentContainerStyle={{
          flex: 1,
          paddingTop: 40,
        }}
      >
        {/* Profile Section */}
        <View className="items-center mb-16">
          <Image
            source={require("../assets/images/janisar.jpg")}
            className="w-28 h-28 rounded-full mb-3 border-4 border-white/30"
          />
          <Text className="text-white text-xl font-semibold">Janisar</Text>
        </View>

        {/* Drawer Items List */}
        <View style={{ flex: 1 }}>
          <DrawerItemList {...props} />
        </View>

        {/* Bottom Logout Button */}
        <View
          style={{
            marginTop: "auto",
            borderTopWidth: 1,
            borderTopColor: "rgba(255,255,255,0.2)",
          }}
        >
          <DrawerItem
            label="Logout"
            labelStyle={{ color: "#fff" }}
            icon={({ size }) => (
              <Ionicons name="log-out-outline" color="#fff" size={size} />
            )}
            onPress={() => console.log("Logout pressed")}
          />
        </View>
      </DrawerContentScrollView>
    </LinearGradient>
  );
}
