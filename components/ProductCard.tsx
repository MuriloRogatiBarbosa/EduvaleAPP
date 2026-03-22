import { Image, StyleSheet, Text, View } from "react-native";

type ProductCardProps = {
  nome: string;
  preco: string;
};

export default function ProductCard({ nome, preco }: ProductCardProps) {
  return (
    <View style={styles.card}>
      <Image
        source={{ uri: "https://via.placeholder.com/150" }}
        style={styles.image}
      />
      <Text style={styles.nome}>{nome}</Text>
      <Text style={styles.preco}>{preco}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    padding: 15,
    marginBottom: 15,
    borderRadius: 10,
    elevation: 3
  },
  image: {
    width: "100%",
    height: 100,
    marginBottom: 10
  },
  nome: {
    fontSize: 16,
    fontWeight: "bold"
  },
  preco: {
    color: "#1e90ff",
    marginTop: 5
  }
});