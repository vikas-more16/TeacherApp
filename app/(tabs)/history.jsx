import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

export default function History() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>A</Text>
            </View>
            <Text style={styles.headerTitle}>History</Text>
          </View>
          <Ionicons name="notifications-outline" size={22} color="#333" />
        </View>

        {/* Date Selector */}
        <TouchableOpacity style={styles.datePicker}>
          <Ionicons name="calendar-outline" size={16} color="#777" />
          <Text style={styles.dateText}>Select Date</Text>
        </TouchableOpacity>

        {/* Today */}
        <Text style={styles.sectionLabel}>Today</Text>

        <HistoryCard percentage="95%" />
        <HistoryCard percentage="93%" />
        <HistoryCard percentage="96%" />

        {/* Yesterday */}
        <Text style={styles.sectionLabel}>Yesterday</Text>

        <HistoryCard percentage="95%" />
        <HistoryCard percentage="95%" />
      </ScrollView>
    </SafeAreaView>
  );
}

/* ---------------- Components ---------------- */

function HistoryCard({ percentage }) {
  return (
    <TouchableOpacity style={styles.historyCard}>
      <View style={styles.cardLeft}>
        <Text style={styles.classTitle}>CSE-A (3rd Year)</Text>
        <Text style={styles.classSub}>Data Structures & Algorithms</Text>
        <Text style={styles.classMeta}>62/65 present</Text>
      </View>

      <View style={styles.cardRight}>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{percentage}</Text>
        </View>
        <Ionicons name="chevron-forward" size={18} color="#999" />
      </View>
    </TouchableOpacity>
  );
}

/* ---------------- Styles ---------------- */

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F6F7FB",
  },

  container: {
    padding: 16,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },

  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
  },

  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#3BCBC0",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
  },

  avatarText: {
    color: "#fff",
    fontWeight: "700",
  },

  headerTitle: {
    fontSize: 18,
    fontWeight: "700",
  },

  datePicker: {
    backgroundColor: "#E0E0E0",
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 18,
  },

  dateText: {
    fontSize: 13,
    color: "#777",
    marginLeft: 6,
    fontWeight: "500",
  },

  sectionLabel: {
    fontSize: 12,
    fontWeight: "600",
    color: "#777",
    marginBottom: 10,
  },

  historyCard: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 14,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },

  cardLeft: {
    flex: 1,
  },

  classTitle: {
    fontSize: 14,
    fontWeight: "700",
  },

  classSub: {
    fontSize: 12,
    color: "#666",
    marginVertical: 4,
  },

  classMeta: {
    fontSize: 11,
    color: "#777",
  },

  cardRight: {
    flexDirection: "row",
    alignItems: "center",
  },

  badge: {
    backgroundColor: "#E8FFF8",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    marginRight: 6,
  },

  badgeText: {
    color: "#2ECC71",
    fontWeight: "700",
    fontSize: 12,
  },
});
