import { View, Text, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function LogoutScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Logged Out</Text>
      <Text style={styles.text}>You have been logged out.</Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 24 },
  title: { fontSize: 24, fontWeight: "700", marginBottom: 12 },
  text: { fontSize: 16, color: "#666" },
});
