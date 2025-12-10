import { StatusBar } from "expo-status-bar";
import { CameraView, CameraType, useCameraPermissions } from "expo-camera";
import { useState } from "react";
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Button,
  Pressable,
} from "react-native";
export default function App() {
  const [facing, setFacing] = useState<CameraType>("back");
  const [permission, requestPermission] = useCameraPermissions();
  const [scannedBarcode, setScannedBarcode] = useState<string | null>(null);
  const [codeScanned, setCodeScanned] = useState<boolean>(false);

  if (!permission) {
    //Camera permissions loading
    return <View />;
  }

  if (!permission.granted) {
    //Camera permission not granted yet
    return (
      <View style={styles.container}>
        <Text style={styles.message}>
          We need your permission to show the camera
        </Text>
        <Button onPress={requestPermission} title="grant permission" />
      </View>
    );
  }

  function toggleCameraFacing() {
    setFacing((current) => (current === "back" ? "front" : "back"));
  }

  const handleBarcodeScanned = ({ data }: { type: string; data: string }) => {
    if (!codeScanned) {
      setCodeScanned(true);
      setScannedBarcode(data);
    }
  };

  const handleScanAgain = () => {
    setCodeScanned(false);
    setScannedBarcode(null);
  };

  return (
    <View style={styles.container}>
      <CameraView
        style={styles.camera}
        facing={facing}
        barcodeScannerSettings={{
          barcodeTypes: ["ean8", "ean13"],
        }}
        onBarcodeScanned={codeScanned ? undefined : handleBarcodeScanned}
      />

      <View style={styles.overlayContainer}>
        <TouchableOpacity
          style={styles.flipButton}
          onPress={toggleCameraFacing}
        >
          <Text style={styles.flipText}>Flip Camera</Text>
        </TouchableOpacity>

        {scannedBarcode && (
          <View style={styles.scanPanel}>
            <Text style={styles.barcodeText}>Barcode: {scannedBarcode}</Text>
            <Pressable style={styles.scanAgainButton} onPress={handleScanAgain}>
              <Text style={styles.scanAgainText}>SCAN AGAIN</Text>
            </Pressable>
          </View>
        )}
      </View>

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
  },
  message: {
    textAlign: "center",
    paddingBottom: 10,
  },
  camera: {
    flex: 1,
  },
  overlayContainer: {
    position: "absolute",
    bottom: 64,
    left: 0,
    right: 0,
    alignItems: "center",
  },
  flipButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 6,
    backgroundColor: "rgba(0,0,0,0.6)",
    marginBottom: 12,
  },
  flipText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "white",
  },
  scanPanel: {
    width: "80%",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: "rgba(0,0,0,0.85)",
    borderRadius: 6,
  },
  barcodeText: {
    color: "white",
    fontSize: 16,
    marginBottom: 8,
  },
  scanAgainButton: {
    backgroundColor: "#1e90ff",
    paddingVertical: 10,
    paddingHorizontal: 24,
    borderRadius: 4,
  },
  scanAgainText: {
    color: "white",
    fontWeight: "bold",
    letterSpacing: 1,
  },
});
