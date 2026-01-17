import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";

export default function ViewStudents() {
  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.back} onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={18} color="#fff" />
            <Text style={styles.backText}>Back</Text>
          </TouchableOpacity>

          <Text style={styles.title}>Classes</Text>
          <Ionicons name="notifications-outline" size={20} />
        </View>

        {/* Table Header */}
        <View style={styles.tableHeader}>
          <Text style={styles.colSid}>SID</Text>
          <Text style={styles.colRoll}>Roll No</Text>
          <Text style={styles.colName}>Name</Text>
          <Text style={styles.colView}>View</Text>
        </View>

        {students.map((s) => (
          <View key={s.sid} style={styles.tableRow}>
            <Text style={styles.sid}>{s.sid}</Text>
            <Text style={styles.roll}>{s.roll}</Text>
            <Text style={styles.name}>{s.name}</Text>

            <TouchableOpacity style={styles.viewBtn}>
              <Text style={styles.viewText}>View</Text>
            </TouchableOpacity>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

/* ---------- Data ---------- */

const students = [
  { sid: 101, roll: 1, name: "Ram Nemade" },
  { sid: 102, roll: 2, name: "Sairaj Umbarkar" },
  { sid: 103, roll: 3, name: "Kunal Chimakar" },
  { sid: 104, roll: 4, name: "Nilesh Bawaskar" },
  { sid: 105, roll: 5, name: "Satvik Diware" },
  { sid: 106, roll: 6, name: "Yash Mali" },
  { sid: 107, roll: 7, name: "Gaurav Pawar" },
  { sid: 108, roll: 8, name: "Swami Deshpande" },
];

/* ---------- Styles ---------- */

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#F6F7FB" },
  container: { padding: 16 },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 14,
  },

  back: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#3BCBC0",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },

  backText: { color: "#fff", marginLeft: 4, fontSize: 12 },
  title: { fontSize: 18, fontWeight: "700" },

  tableHeader: {
    flexDirection: "row",
    backgroundColor: "#DDD",
    borderRadius: 8,
    padding: 10,
    marginBottom: 6,
  },

  colSid: { width: 50, fontWeight: "700" },
  colRoll: { width: 60, fontWeight: "700" },
  colName: { flex: 1, fontWeight: "700" },
  colView: { width: 60, textAlign: "center", fontWeight: "700" },

  tableRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#EAEAEA",
    padding: 10,
    borderRadius: 8,
    marginBottom: 6,
  },

  sid: { width: 50 },
  roll: { width: 60 },
  name: { flex: 1, fontSize: 13 },

  viewBtn: {
    backgroundColor: "#3BCBC0",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
  },

  viewText: {
    color: "#fff",
    fontSize: 11,
    fontWeight: "600",
  },
});
