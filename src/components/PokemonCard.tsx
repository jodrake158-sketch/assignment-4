import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

type Props = {
  name: string;
  image: string;
  number: number;
  isFavourite: boolean;
  onToggleFavourite: () => void;
  onPress: () => void;
};

export default function PokemonCard({
  name,
  image,
  number,
  isFavourite,
  onToggleFavourite,
  onPress,
}: Props) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.7}>
      <View style={styles.imageContainer}>
        <Image source={{ uri: image }} style={styles.image} resizeMode="contain" />
      </View>
      <View style={styles.info}>
        <View>
          <Text style={styles.name}>{name.charAt(0).toUpperCase() + name.slice(1)}</Text>
          <Text style={styles.number}>N°{String(number).padStart(3, "0")}</Text>
        </View>
        <TouchableOpacity onPress={onToggleFavourite} hitSlop={12}>
          <Ionicons
            name={isFavourite ? "heart" : "heart-outline"}
            size={24}
            color={isFavourite ? "#EF4444" : "#999"}
          />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    marginBottom: 12,
    overflow: "hidden",
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  imageContainer: {
    backgroundColor: "#E8F0FE",
    padding: 10,
  },
  image: {
    width: "100%",
    height: 140,
  },
  info: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 12,
  },
  name: { fontSize: 18, fontWeight: "600" },
  number: { fontSize: 13, color: "#999", marginTop: 2 },
});
