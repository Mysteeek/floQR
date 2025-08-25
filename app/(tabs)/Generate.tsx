import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function QRGeneratorScreen() {
  const items = [
    { label: "URL", icon: "link-outline" },
    { label: "Text", icon: "text-outline" },
    { label: "Email", icon: "mail-outline" },
    { label: "Phone", icon: "call-outline" },
    { label: "Contact", icon: "person-outline" },
    { label: "Wi-Fi", icon: "wifi-outline" },
    { label: "Event Info", icon: "calendar-outline" },
    { label: "Location", icon: "location-outline" },
    { label: "SMS", icon: "chatbubble-outline" },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.header}>QR Generator</Text>
      <ScrollView contentContainerStyle={styles.grid}>
        {items.map((item, index) => (
          <TouchableOpacity key={index} style={styles.card}>
            <Ionicons name={item.icon as any} size={28} color="black" />
            <Text style={styles.cardText}>{item.label}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "black",
    padding: 20,
  },
  header: {
    fontSize: 22,
    fontFamily: "Montserrat",
    fontWeight: "bold",
    color: "white",
    marginBottom: 20,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  card: {
    width: "30%",
    height: 100,
    backgroundColor: "#39ff14",
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },
  cardText: {
    marginTop: 10,
    color: "black",
    fontSize: 14,
    fontFamily: "Urbanist",
  },
});
