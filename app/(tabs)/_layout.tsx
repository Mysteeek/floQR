import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: "#39ff14", // Active icon/text color
        tabBarInactiveTintColor: "white", // Inactive text color
        tabBarStyle: {
          backgroundColor: "black", // Tab bar background
        },
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: keyof typeof Ionicons.glyphMap = "ellipse";

          if (route.name === "Scan") {
            iconName = focused ? "qr-code" : "qr-code-outline";
          } else if (route.name === "Generate") {
            iconName = focused ? "create" : "create-outline";
          } else if (route.name === "History") {
            iconName = focused ? "time" : "time-outline";
          } else if (route.name === "More") {
            iconName = focused ? "menu" : "menu-outline";
          }

          return (
              <Ionicons name={iconName} size={size} color={color} />
          );
        },
      })}
    >
      <Tabs.Screen name="Scan" options={{ title: "Scan" }} />
      <Tabs.Screen name="Generate" options={{ title: "Generate" }} />
      <Tabs.Screen name="History" options={{ title: "History" }} />
      <Tabs.Screen name="More" options={{ title: "More" }} />
    </Tabs>
  );
}
