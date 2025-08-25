import AsyncStorage from "@react-native-async-storage/async-storage";
import { CameraView, useCameraPermissions } from "expo-camera";
import React, { useEffect, useState } from "react";
import {
  Alert,
  Dimensions,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const { width } = Dimensions.get("window");

export default function QRScannerScreen() {
  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState(false);
  const [history, setHistory] = useState<string[]>([]);

  // Load history on startup
  useEffect(() => {
    loadHistory();
  }, []);

  // Save scanned data
  const saveHistory = async (data: string) => {
    try {
      const newHistory = [data, ...history]; // newest on top
      setHistory(newHistory);
      await AsyncStorage.setItem("qrHistory", JSON.stringify(newHistory));
    } catch (error) {
      console.log("Error saving history:", error);
    }
  };

  // Load history
  const loadHistory = async () => {
    try {
      const stored = await AsyncStorage.getItem("qrHistory");
      if (stored) {
        setHistory(JSON.parse(stored));
      }
    } catch (error) {
      console.log("Error loading history:", error);
    }
  };

  // Handle scanned QR
  const handleBarCodeScanned = ({ type, data }: { type: string; data: string }) => {
    setScanned(true);
    Alert.alert("QR Code Scanned!", `Type: ${type}\nData: ${data}`);
    saveHistory(data);
  };

  if (!permission) {
    // Still checking permission
    return (
      <View style={styles.center}>
        <Text style={styles.text}>Requesting camera permission...</Text>
      </View>
    );
  }

  if (!permission.granted) {
    return (
      <View style={styles.center}>
        <Text style={styles.text}>No access to camera</Text>
        <TouchableOpacity onPress={requestPermission} style={styles.rescanButton}>
          <Text style={styles.rescanText}>Grant Permission</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <Text style={styles.header}>QR Scanner</Text>

      {/* QR Scanner */}
      <View style={styles.scannerFrame}>
        <CameraView
          style={StyleSheet.absoluteFillObject}
          facing="back"
          barcodeScannerSettings={{
            barcodeTypes: ["qr", "ean13", "ean8", "code128"], // add types you want
          }}
          onBarcodeScanned={scanned ? undefined : handleBarCodeScanned}
        />
      </View>

      {scanned && (
        <TouchableOpacity
          style={styles.rescanButton}
          onPress={() => setScanned(false)}
        >
          <Text style={styles.rescanText}>Scan Again</Text>
        </TouchableOpacity>
      )}

      {/* History Section */}
      <FlatList
        data={history}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <View style={styles.historyItem}>
            <Text style={styles.historyText}>{item}</Text>
          </View>
        )}
        ListEmptyComponent={
          <Text style={styles.text}>No history yet. Scan something!</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
    alignItems: "center",
    paddingTop: 50,
  },
  header: {
    fontSize: 22,
    fontFamily: "Montserrat-Bold",
    color: "#fff",
    marginBottom: 12,
  },
  scannerFrame: {
    width: width * 0.8,
    height: width * 0.8,
    borderWidth: 2,
    borderColor: "#39ff14",
    borderRadius: 12,
    overflow: "hidden",
    alignItems: "center",
    justifyContent: "center",
  },
  rescanButton: {
    backgroundColor: "#39ff14",
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
    marginVertical: 20,
  },
  rescanText: {
    color: "#000",
    fontFamily: "Urbanist-Bold",
    fontSize: 14,
  },
  historyItem: {
    backgroundColor: "#111",
    borderBottomWidth: 1,
    borderBottomColor: "#39ff14",
    padding: 12,
    marginHorizontal: 16,
    marginVertical: 4,
    borderRadius: 6,
  },
  historyText: {
    color: "#fff",
    fontFamily: "Urbanist-Regular",
  },
  text: {
    color: "#fff",
    fontFamily: "Urbanist-Regular",
  },
  center: {
    flex: 1,
    backgroundColor: "#000",
    justifyContent: "center",
    alignItems: "center",
  },
});
