import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Dashboard() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>A</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.welcome}>Attendify</Text>
            <Text style={styles.subTitle}>Welcome, Prof. S B Pagrut</Text>
          </View>
          <Ionicons name="notifications-outline" size={24} color="#333" />
        </View>

        {/* Overview */}
        <Text style={styles.sectionTitle}>Today's Overview</Text>

        <View style={styles.cardGrid}>
          <StatCard
            title="Total Students"
            value="175"
            subtitle="Across 3 batches"
            color="#3BCBC0"
          />
          <StatCard
            title="Present Today"
            value="100"
            subtitle="60% attendance"
            color="#2ECC71"
          />
          <StatCard
            title="Absent Today"
            value="75"
            subtitle="40% of total"
            color="#F5A623"
          />
          <StatCard
            title="Total Lectures"
            value="25"
            subtitle="This semester"
            color="#F2994A"
          />
        </View>

        {/* Classes */}
        <Text style={styles.sectionTitle}>Your Classes</Text>

        <ClassCard />
        <ClassCard />
      </ScrollView>
    </SafeAreaView>
  );
}

function StatCard({ title, value, subtitle, color }) {
  return (
    <View style={[styles.statCard, { backgroundColor: color }]}>
      <Text style={styles.statTitle}>{title}</Text>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statSub}>{subtitle}</Text>
    </View>
  );
}

function ClassCard() {
  return (
    <View style={styles.classCard}>
      <View style={styles.classHeader}>
        <Text style={styles.classTitle}>CSE-A (3rd Year)</Text>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>94%</Text>
        </View>
      </View>

      <Text style={styles.classSub}>Data Structures & Algorithms</Text>

      <View style={styles.classInfo}>
        <Text style={styles.infoText}>👥 65 students</Text>
        <Text style={styles.infoText}>⏰ 9:00 AM</Text>
      </View>

      <View style={styles.actions}>
        <TouchableOpacity
          style={styles.takeBtn}
          onPress={() => router.push("../class-details")}
        >
          <Text style={styles.takeText}>Take Attendance</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.manageBtn}
          onPress={() => router.push("../attendance-record")}
        >
          <Text style={styles.manageText}>Manage Class</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

/* ---------------- Styles ---------------- */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F6F7FB",
    padding: 16,
  },
  safeArea: {
    flex: 1,
    backgroundColor: "#F6F7FB",
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },

  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#3BCBC0",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },

  avatarText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },

  welcome: {
    fontSize: 16,
    fontWeight: "700",
  },

  subTitle: {
    fontSize: 12,
    color: "#666",
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 12,
  },

  cardGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginBottom: 20,
  },

  statCard: {
    width: "48%",
    borderRadius: 14,
    padding: 14,
    marginBottom: 12,
  },

  statTitle: {
    color: "#fff",
    fontSize: 13,
    fontWeight: "600",
  },

  statValue: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "bold",
    marginVertical: 6,
  },

  statSub: {
    color: "#EFFFFC",
    fontSize: 11,
  },

  classCard: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 14,
    marginBottom: 14,
  },

  classHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  classTitle: {
    fontSize: 14,
    fontWeight: "700",
  },

  badge: {
    backgroundColor: "#E8FFF8",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },

  badgeText: {
    color: "#2ECC71",
    fontWeight: "700",
    fontSize: 12,
  },

  classSub: {
    fontSize: 12,
    color: "#666",
    marginVertical: 6,
  },

  classInfo: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },

  infoText: {
    fontSize: 12,
    color: "#444",
  },

  actions: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  takeBtn: {
    backgroundColor: "#3BCBC0",
    paddingVertical: 10,
    borderRadius: 10,
    width: "48%",
    alignItems: "center",
  },

  takeText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 12,
  },

  manageBtn: {
    backgroundColor: "#E6F8F6",
    paddingVertical: 10,
    borderRadius: 10,
    width: "48%",
    alignItems: "center",
  },

  manageText: {
    color: "#3BCBC0",
    fontWeight: "700",
    fontSize: 12,
  },
});
