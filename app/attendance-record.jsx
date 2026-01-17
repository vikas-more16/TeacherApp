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

export default function AttendanceRecord() {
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

          <TouchableOpacity
            style={styles.viewBtn}
            onPress={() => router.push("./view-students")}
          >
            <Text style={styles.viewText}>View Students</Text>
          </TouchableOpacity>
        </View>

        {/* Top Info Cards */}
        <View style={styles.topGrid}>
          <InfoCard title="Class" value="CSE-A (3rd year)" color="#3BCBC0" />
          <InfoCard
            title="Subject"
            value="Data Structure & Algorithm"
            color="#2ECC71"
          />
        </View>

        <View style={styles.topGrid}>
          <InfoCard title="Total Students" value="22" color="#F5A623" />
          <InfoCard title="Lectures" value="18" color="#F2994A" />
        </View>

        {/* Attendance Record */}
        <View style={styles.recordHeader}>
          <Text style={styles.section}>Attendance Record</Text>

          <TouchableOpacity style={styles.dropdown}>
            <Text style={styles.dropdownText}>Lecture 1 - 28/08/2025</Text>
            <Ionicons name="chevron-down" size={16} color="#666" />
          </TouchableOpacity>
        </View>

        {/* Table Header */}
        <View style={styles.tableHeader}>
          <Text style={styles.colRoll}>Roll No.</Text>
          <Text style={styles.colName}>Name</Text>
          <Text style={styles.colStatus}>Status</Text>
        </View>

        {/* Table Rows */}
        {students.map((s) => (
          <View key={s.roll} style={styles.tableRow}>
            <View style={styles.rollCircle}>
              <Text style={styles.rollText}>{s.roll}</Text>
            </View>

            <Text style={styles.name}>{s.name}</Text>

            <Ionicons
              name={s.present ? "checkmark-circle" : "close-circle"}
              size={18}
              color={s.present ? "#2ECC71" : "#E74C3C"}
            />
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

/* ---------- Components ---------- */

function InfoCard({ title, value, color }) {
  return (
    <View style={[styles.infoCard, { backgroundColor: color }]}>
      <Text style={styles.infoTitle}>{title}</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  );
}

/* ---------- Dummy Data ---------- */

const students = [
  { roll: 1, name: "Ram Nemade", present: true },
  { roll: 2, name: "Sairaj Umbarkar", present: true },
  { roll: 3, name: "Kunal Chimakar", present: false },
  { roll: 4, name: "Nilesh Bawaskar", present: true },
  { roll: 5, name: "Satvik Diware", present: true },
];

/* ---------- Styles ---------- */

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#F6F7FB",
  },

  container: {
    padding: 16,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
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

  backText: {
    color: "#fff",
    marginLeft: 4,
    fontSize: 12,
  },

  title: {
    fontSize: 18,
    fontWeight: "700",
  },

  viewBtn: {
    backgroundColor: "#E6F8F6",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },

  viewText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#3BCBC0",
  },

  topGrid: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },

  infoCard: {
    width: "48%",
    borderRadius: 14,
    padding: 12,
  },

  infoTitle: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "600",
  },

  infoValue: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "700",
    marginTop: 4,
  },

  recordHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginVertical: 14,
  },

  section: {
    fontSize: 14,
    fontWeight: "700",
  },

  dropdown: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#EFEFEF",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },

  dropdownText: {
    fontSize: 11,
    marginRight: 4,
    color: "#444",
  },

  tableHeader: {
    flexDirection: "row",
    backgroundColor: "#DDD",
    borderRadius: 8,
    padding: 10,
    marginBottom: 6,
  },

  colRoll: {
    width: 60,
    fontWeight: "700",
  },

  colName: {
    flex: 1,
    fontWeight: "700",
  },

  colStatus: {
    width: 60,
    textAlign: "center",
    fontWeight: "700",
  },

  tableRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#EAEAEA",
    padding: 10,
    borderRadius: 8,
    marginBottom: 6,
  },

  rollCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "#3BCBC0",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },

  rollText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "700",
  },

  name: {
    flex: 1,
    fontSize: 13,
  },
});
