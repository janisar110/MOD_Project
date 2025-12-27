import { Ionicons } from "@expo/vector-icons";
import { DrawerNavigationProp } from "@react-navigation/drawer";
import { LinearGradient } from "expo-linear-gradient";
import { router, useNavigation, usePathname } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Header() {
  const pathname = usePathname();
  const navigation = useNavigation<DrawerNavigationProp<any>>();

  const screenName =
    pathname === "/" || pathname === "/(tabs)"
      ? "Home"
      : pathname
          .replace("/", "")
          .replace(/-/g, " ")
          .replace(/\b\w/g, (c) => c.toUpperCase());

  return (
    <View className="items-center">
      <LinearGradient
        colors={["#2C3666", "#8E44EE"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.header}
      >
        {/* Left Drawer Icon */}
        <TouchableOpacity onPress={() => navigation.openDrawer()}>
          <Ionicons name="menu" size={26} color="#fff" />
        </TouchableOpacity>

        {/* Center Title */}
        <Text className="text-white text-base font-semibold">{screenName}</Text>

        {/* Right Notification Icon */}
        <TouchableOpacity
          onPress={() => router.push("/notifications")}
          style={styles.notificationButton}
          activeOpacity={0.7}
        >
          <Ionicons name="notifications-outline" size={20} color="#fff" />
        </TouchableOpacity>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    marginTop: 35, // space from top
  },
  header: {
    width: "90%",
    height: 56,
    borderRadius: 28,
    paddingHorizontal: 20,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4, // Android shadow
    top: 40,
  },
  title: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  notificationButton: {
    backgroundColor: "rgba(255, 255, 255, 0.2)", // white with 20% opacity
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
  },
});
