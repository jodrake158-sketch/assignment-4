import { useEffect, useState } from "react";
import {
  FlatList,
  ActivityIndicator,
  Text,
  View,
  StyleSheet,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import PokemonCard from "@/components/PokemonCard";

type Pokemon = {
  name: string;
  url: string;
};

export default function HomeScreen() {
  const [pokemon, setPokemon] = useState<Pokemon[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [favourites, setFavourites] = useState<Set<number>>(new Set());
  const router = useRouter();

  useEffect(() => {
    fetch("https://pokeapi.co/api/v2/pokemon?limit=20")
      .then((res) => {
        if (!res.ok) throw new Error();
        return res.json();
      })
      .then((data) => setPokemon(data.results))
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, []);

  const toggleFavourite = (id: number) => {
    setFavourites((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.center}>
        <ActivityIndicator size="large" color="#3B82F6" />
      </SafeAreaView>
    );
  }

  if (error) {
    return (
      <SafeAreaView style={styles.center}>
        <Text style={styles.errorText}>
          Failed to load Pokémon. Check your connection and try again.
        </Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
    <FlatList
      data={pokemon}
      keyExtractor={(item) => item.name}
      contentContainerStyle={styles.list}
      renderItem={({ item, index }) => {
        const id = index + 1;
        return (
          <PokemonCard
            name={item.name}
            image={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`}
            number={id}
            isFavourite={favourites.has(id)}
            onToggleFavourite={() => toggleFavourite(id)}
            onPress={() => router.push(`/pokemon/${id}`)}
          />
        );
      }}
    />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  list: { padding: 12 },
  errorText: { fontSize: 16, color: "#666", textAlign: "center", padding: 20 },
});
