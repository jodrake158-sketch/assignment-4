import { View, Text, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function AboutScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Pokédex App</Text>
      <Text style={styles.text}>
        A simple Pokémon browser built with Expo Router and the PokéAPI.
      </Text>
      <Text style={styles.text}>Version 1.0.0</Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 24 },
  title: { fontSize: 24, fontWeight: "700", marginBottom: 12 },
  text: { fontSize: 16, color: "#666", marginBottom: 8, textAlign: "center" },
});
