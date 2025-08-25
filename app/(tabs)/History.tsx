import { Ionicons } from "@expo/vector-icons"; // For icons
import React from "react";
import { StyleSheet, Text, View } from "react-native";

export default function HistoryScreen() {
  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerText}>History</Text>
        <Ionicons name="filter-outline" size={24} color="#fff" />
      </View>

      {/* Tabs */}
      <View style={styles.tabs}>
        <Text style={[styles.tabText, styles.activeTab]}>Generated</Text>
        <Text style={styles.tabText}>Scanned QR</Text>
        <Text style={styles.tabText}>Favourite</Text>
      </View>

      {/* Empty History Section */}
      <View style={styles.emptyContainer}>
        <Ionicons name="document-outline" size={80} color="#666" />
        <Text style={styles.emptyTitle}>No History Found</Text>
        <Text style={styles.emptySubtitle}>
          No history found. Start using the app to see your activity here
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000", // Black background
    paddingHorizontal: 16,
    paddingTop: 40,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  headerText: {
    fontSize: 22,
    fontFamily: "Montserrat-Bold",
    color: "#fff",
  },
  tabs: {
    flexDirection: "row",
    justifyContent: "space-around",
    borderBottomWidth: 1,
    borderBottomColor: "#444",
    paddingBottom: 10,
  },
  tabText: {
    fontSize: 16,
    fontFamily: "Urbanist-Regular",
    color: "#fff",
  },
  activeTab: {
    borderBottomWidth: 2,
    borderBottomColor: "#39ff14",
    color: "#39ff14",
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  emptyTitle: {
    fontSize: 20,
    fontFamily: "Montserrat-SemiBold",
    color: "#fff",
    marginTop: 10,
  },
  emptySubtitle: {
    fontSize: 14,
    fontFamily: "Urbanist-Regular",
    color: "#ccc",
    textAlign: "center",
    marginTop: 6,
  },
});
