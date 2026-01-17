import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function QRSession() {
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.box}>
        <Text style={styles.scan}>Scan to Mark Attendance</Text>
        <Text style={styles.timer}>5:00</Text>
        <Text style={styles.remain}>Time remaining</Text>

        <TouchableOpacity style={styles.close}>
          <Text style={styles.closeText}>Close QR code</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.panel}>
          <Text
            style={styles.panelText}
            onPress={() => router.push("./teacher-panel")}
          >
            Open Teacher Panel
          </Text>
        </TouchableOpacity>

        <View style={styles.row}>
          <TouchableOpacity style={styles.share}>
            <Ionicons name="share-social" size={14} color="#fff" />
            <Text style={styles.btnText}> Share QR code</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.download}>
            <Ionicons name="download" size={14} color="#fff" />
            <Text style={styles.btnText}> Download QR</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.code}>2k3s8b</Text>
        <Text style={styles.note}>
          Students can also mark attendance using this code
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#F6F7FB", padding: 16 },
  box: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 20,
    alignItems: "center",
  },
  scan: { fontSize: 14, fontWeight: "600" },
  timer: { fontSize: 36, fontWeight: "700", marginVertical: 8 },
  remain: { fontSize: 12, color: "#777" },
  close: {
    backgroundColor: "#E74C3C",
    padding: 10,
    borderRadius: 8,
    width: "100%",
    marginTop: 14,
  },
  closeText: { color: "#fff", textAlign: "center" },
  panel: {
    backgroundColor: "#F2994A",
    padding: 10,
    borderRadius: 8,
    width: "100%",
    marginTop: 8,
  },
  panelText: { color: "#fff", textAlign: "center" },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    marginTop: 10,
  },
  share: {
    backgroundColor: "#2ECC71",
    padding: 10,
    borderRadius: 8,
    width: "48%",
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "center",
  },
  download: {
    backgroundColor: "#3498DB",
    padding: 10,
    borderRadius: 8,
    width: "48%",
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "center",
  },
  btnText: { color: "#fff", fontSize: 12 },
  code: { fontSize: 22, fontWeight: "700", color: "#3BCBC0", marginTop: 14 },
  note: { fontSize: 11, color: "#666", textAlign: "center" },
});
