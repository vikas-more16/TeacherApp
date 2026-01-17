import { View, Text, StyleSheet, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function TeacherPanel() {
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.stats}>
        <Stat value="22" label="Total" />
        <Stat value="16" label="Present" />
        <Stat value="6" label="Absent" color="#E74C3C" />
      </View>

      <ScrollView>
        {[
          "Ram Nemade",
          "Sairaj Umbarkar",
          "Kunal Chimakar",
          "Nilesh Bawaskar",
        ].map((n, i) => (
          <View key={i} style={styles.row}>
            <Text>{i + 1}</Text>
            <Text style={{ flex: 1 }}>{n}</Text>
            <Text>✅</Text>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#F6F7FB", padding: 16 },
  stats: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  stat: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 10,
    width: "30%",
    alignItems: "center",
  },
  row: {
    flexDirection: "row",
    backgroundColor: "#E0E0E0",
    padding: 10,
    borderRadius: 8,
    marginBottom: 6,
  },
});

function Stat({ value, label, color = "#3BCBC0" }) {
  return (
    <View
      style={{
        backgroundColor: "#fff",
        borderRadius: 10,
        padding: 10,
        width: "30%",
        alignItems: "center",
      }}
    >
      <Text style={{ fontWeight: "700", color }}>{value}</Text>
      <Text>{label}</Text>
    </View>
  );
}
