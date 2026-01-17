import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

export default function Classes() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>A</Text>
            </View>
            <Text style={styles.headerTitle}>Classes</Text>
          </View>
          <Ionicons name="notifications-outline" size={22} color="#333" />
        </View>

        {/* Search */}
        <View style={styles.searchBox}>
          <Ionicons name="search-outline" size={18} color="#999" />
          <TextInput
            placeholder="Search Classes..."
            placeholderTextColor="#999"
            style={styles.searchInput}
          />
        </View>

        {/* Class Cards */}
        <ClassCard />
        <ClassCard />
        <ClassCard />
        <ClassCard />
      </ScrollView>
    </SafeAreaView>
  );
}

/* ---------------- Components ---------------- */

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
        <View style={styles.infoItem}>
          <Ionicons name="people-outline" size={14} color="#666" />
          <Text style={styles.infoText}>65 students</Text>
        </View>

        <View style={styles.infoItem}>
          <Ionicons name="time-outline" size={14} color="#666" />
          <Text style={styles.infoText}>9:00 AM</Text>
        </View>
      </View>

      <View style={styles.actions}>
        <TouchableOpacity style={styles.takeBtn}>
          <Ionicons name="qr-code-outline" size={14} color="#fff" />
          <Text style={styles.takeText}> Take Attendance</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.manageBtn}>
          <Ionicons name="settings-outline" size={14} color="#3BCBC0" />
          <Text style={styles.manageText}> Manage Class</Text>
        </TouchableOpacity>
      </View>
    </View>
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

  searchBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#EFEFEF",
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 18,
  },

  searchInput: {
    marginLeft: 8,
    fontSize: 13,
    flex: 1,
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
    marginBottom: 12,
  },

  infoItem: {
    flexDirection: "row",
    alignItems: "center",
  },

  infoText: {
    fontSize: 12,
    color: "#444",
    marginLeft: 4,
  },

  actions: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  takeBtn: {
    backgroundColor: "#3BCBC0",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 10,
    borderRadius: 10,
    width: "48%",
  },

  takeText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 12,
  },

  manageBtn: {
    backgroundColor: "#E6F8F6",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 10,
    borderRadius: 10,
    width: "48%",
  },

  manageText: {
    color: "#3BCBC0",
    fontWeight: "700",
    fontSize: 12,
  },
});
