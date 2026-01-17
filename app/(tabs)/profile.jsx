import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

export default function Profile() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>A</Text>
            </View>
            <Text style={styles.headerTitle}>Profile</Text>
          </View>
          <Ionicons name="notifications-outline" size={22} color="#333" />
        </View>

        {/* Profile Card */}
        <View style={styles.profileCard}>
          <View style={styles.profileTop}>
            <View style={styles.profileAvatar}>
              <Ionicons name="person-outline" size={30} color="#3BCBC0" />
            </View>
            <View>
              <Text style={styles.name}>Prof. S B Pagrut</Text>
              <Text style={styles.role}>Associate Professor</Text>
            </View>
          </View>

          <View style={styles.infoRow}>
            <Ionicons name="mail-outline" size={18} color="#666" />
            <Text style={styles.infoText}>sbpagrut@gmail.com</Text>
          </View>

          <View style={styles.infoRow}>
            <Ionicons name="call-outline" size={18} color="#666" />
            <Text style={styles.infoText}>+91 9898989898</Text>
          </View>

          <View style={styles.infoRow}>
            <Ionicons name="home-outline" size={18} color="#666" />
            <Text style={styles.infoText}>SSGMCE, Shegaon</Text>
          </View>
        </View>

        {/* Summary */}
        <Text style={styles.sectionTitle}>This Month's Summary</Text>

        <View style={styles.summaryRow}>
          <SummaryCard value="5" label="Batches" />
          <SummaryCard value="303" label="Students" color="#2ECC71" />
          <SummaryCard value="87%" label="Avg. Rate" color="#F2994A" />
        </View>

        {/* Settings */}
        <Text style={styles.sectionTitle}>Settings</Text>

        <SettingsItem
          icon="notifications-outline"
          title="Notifications"
          subtitle="Manage notifications"
        />
        <SettingsItem
          icon="moon-outline"
          title="Appearance"
          subtitle="Dark mode"
        />
        <SettingsItem
          icon="shield-checkmark-outline"
          title="Privacy"
          subtitle="Security settings"
        />
        <SettingsItem
          icon="log-out-outline"
          title="Logout"
          subtitle="Remove account"
          danger
        />
      </ScrollView>
    </SafeAreaView>
  );
}

/* ---------------- Components ---------------- */

function SummaryCard({ value, label, color = "#3BCBC0" }) {
  return (
    <View style={styles.summaryCard}>
      <Text style={[styles.summaryValue, { color }]}>{value}</Text>
      <Text style={styles.summaryLabel}>{label}</Text>
    </View>
  );
}

function SettingsItem({ icon, title, subtitle, danger }) {
  return (
    <TouchableOpacity style={styles.settingsItem}>
      <View style={styles.settingsLeft}>
        <View
          style={[
            styles.settingsIcon,
            danger && { backgroundColor: "#FFECEC" },
          ]}
        >
          <Ionicons
            name={icon}
            size={18}
            color={danger ? "#E74C3C" : "#3BCBC0"}
          />
        </View>
        <View>
          <Text style={[styles.settingsTitle, danger && { color: "#E74C3C" }]}>
            {title}
          </Text>
          <Text style={styles.settingsSub}>{subtitle}</Text>
        </View>
      </View>

      <Ionicons name="chevron-forward" size={18} color="#999" />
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
    marginBottom: 18,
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

  profileCard: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
  },

  profileTop: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 14,
  },

  profileAvatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    borderWidth: 3,
    borderColor: "#3BCBC0",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },

  name: {
    fontSize: 16,
    fontWeight: "700",
  },

  role: {
    fontSize: 12,
    color: "#777",
  },

  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 8,
  },

  infoText: {
    fontSize: 12,
    color: "#555",
    marginLeft: 8,
  },

  sectionTitle: {
    fontSize: 14,
    fontWeight: "700",
    marginBottom: 10,
  },

  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },

  summaryCard: {
    backgroundColor: "#fff",
    borderRadius: 14,
    width: "31%",
    paddingVertical: 14,
    alignItems: "center",
  },

  summaryValue: {
    fontSize: 18,
    fontWeight: "700",
  },

  summaryLabel: {
    fontSize: 11,
    color: "#777",
    marginTop: 4,
  },

  settingsItem: {
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 14,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },

  settingsLeft: {
    flexDirection: "row",
    alignItems: "center",
  },

  settingsIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#E6F8F6",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },

  settingsTitle: {
    fontSize: 14,
    fontWeight: "600",
  },

  settingsSub: {
    fontSize: 11,
    color: "#777",
  },
});
