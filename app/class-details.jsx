import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ClassDetails() {
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.back} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={18} color="#fff" />
          <Text style={styles.backText}>Back</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Classes</Text>
        <Ionicons name="notifications-outline" size={20} />
      </View>

      <View style={styles.card}>
        <Text style={styles.item}>
          <Text style={styles.bold}>Class:</Text> CSE-A (3rd year)
        </Text>
        <Text style={styles.item}>
          <Text style={styles.bold}>Subject:</Text> Data Structure & Algorithm
        </Text>
        <Text style={styles.item}>
          <Text style={styles.bold}>Total Students:</Text> 65
        </Text>
        <Text style={styles.item}>
          <Text style={styles.bold}>Lecture No.:</Text> 18
        </Text>
      </View>

      <TouchableOpacity
        style={styles.qrBtn}
        onPress={() => router.push("./qr-session")}
      >
        <Ionicons name="qr-code-outline" size={18} color="#fff" />
        <Text style={styles.qrText}> Generate QR code</Text>
      </TouchableOpacity>

      <Text style={styles.note}>
        Click to generate a new QR code for attendance
      </Text>

      <View style={styles.instructions}>
        <Text style={styles.instTitle}>Instructions</Text>
        <Text style={styles.inst}>• QR codes are valid for 5 minutes</Text>
        <Text style={styles.inst}>• Each student can scan once</Text>
        <Text style={styles.inst}>• New QR for every lecture</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#F6F7FB", padding: 16 },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  back: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#3BCBC0",
    padding: 6,
    borderRadius: 8,
  },
  backText: { color: "#fff", marginLeft: 4, fontSize: 12 },
  title: { fontSize: 18, fontWeight: "700" },
  card: {
    backgroundColor: "#E0E0E0",
    borderRadius: 16,
    padding: 16,
    marginVertical: 20,
  },
  item: { fontSize: 13, marginBottom: 6 },
  bold: { fontWeight: "700" },
  qrBtn: {
    backgroundColor: "#3BCBC0",
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "center",
  },
  qrText: { color: "#fff", fontWeight: "700" },
  note: {
    textAlign: "center",
    fontSize: 11,
    color: "#666",
    marginVertical: 10,
  },
  instructions: { backgroundColor: "#fff", borderRadius: 16, padding: 14 },
  instTitle: { fontWeight: "700", marginBottom: 6 },
  inst: { fontSize: 12, color: "#555" },
});
