import { Feather, Ionicons } from "@expo/vector-icons";
import React from "react";
import { SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

const MenuScreen: React.FC = () => {
  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Ionicons name="arrow-back" size={24} color="#FFF" />
        <View>
          <Text style={styles.title}>QR Reader</Text>
          <Text style={styles.subtitle}>Scan QR & Barcode very quickly</Text>
        </View>
      </View>

      {/* Upgrade Button */}
      <TouchableOpacity style={styles.upgradeButton}>
        <Text style={styles.upgradeText}>Upgrade to Premium</Text>
      </TouchableOpacity>

      {/* Menu Options */}
      <View style={styles.menu}>
        <TouchableOpacity style={styles.menuItem}>
          <Feather name="settings" size={22} color="#FFF" />
          <Text style={styles.menuText}>Settings</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem}>
          <Feather name="star" size={22} color="#FFF" />
          <Text style={styles.menuText}>Rate us</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem}>
          <Feather name="share-2" size={22} color="#FFF" />
          <Text style={styles.menuText}>Share App</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem}>
          <Feather name="lock" size={22} color="#FFF" />
          <Text style={styles.menuText}>Privacy Policy</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000000",
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 30,
  },
  title: {
    fontSize: 20,
    fontFamily: "Montserrat-Bold",
    color: "#FFFFFF",
    marginLeft: 10,
  },
  subtitle: {
    fontSize: 14,
    fontFamily: "Urbanist-Regular",
    color: "#AAAAAA",
    marginLeft: 10,
  },
  upgradeButton: {
    backgroundColor: "#39FF14",
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: "center",
    marginBottom: 40,
  },
  upgradeText: {
    fontSize: 16,
    fontFamily: "Urbanist-Bold",
    color: "#000000",
  },
  menu: {
    marginTop: 10,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 18,
    borderBottomColor: "#222",
    borderBottomWidth: 1,
  },
  menuText: {
    fontSize: 16,
    fontFamily: "Montserrat-Regular",
    color: "#FFFFFF",
    marginLeft: 15,
  },
});

export default MenuScreen;
