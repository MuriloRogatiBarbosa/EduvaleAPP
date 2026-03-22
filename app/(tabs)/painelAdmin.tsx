import { useLocalSearchParams, useRouter } from "expo-router";
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native";

const produtos = [
  { id: 1, nome: "Notebook", preco: "R$ 3000", imagem: require("../../assets/images/not.png") },
  { id: 2, nome: "Celular", preco: "R$ 2000", imagem: require("../../assets/images/cel.png") },
  { id: 3, nome: "Fone", preco: "R$ 300", imagem: require("../../assets/images/fon.png") },
  { id: 4, nome: "Mouse", preco: "R$ 150", imagem: require("../../assets/images/mouse.png") },
  { id: 5, nome: "Teclado", preco: "R$ 250", imagem: require("../../assets/images/teclado.png") },
];

export default function PainelAdmin() {
  const { user } = useLocalSearchParams();
  const router = useRouter();

  return (
    <View>
      <Text>Olá, {user}</Text>

      <TouchableOpacity onPress={() => router.push("/cadastroProduto")}>
        <Text style={styles.buttonText}>Ir para Cadastro de Produto</Text>
      </TouchableOpacity>

      <FlatList
        style={styles.list}
        data={produtos}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View>
            <Text>{item.id}</Text>
            <Text>{item.nome}</Text>
            <Text>{item.preco}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  list: {
    marginTop: 20,
    paddingHorizontal: 20,
    backgroundColor: "#1d62a8",
    borderRadius: 10,
  },
  buttonText: {
    color: "#1e90ff",
    fontSize: 16,
    fontWeight: "bold",
    marginTop: 20,
    textAlign: "center",
  },
});