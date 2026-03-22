import { useLocalSearchParams, useRouter } from "expo-router";
import {
  Alert,
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from "react-native";

export default function PainelAluno() {
  const { user } = useLocalSearchParams();
  const router = useRouter();

  const produtos = [
    {
      id: "1",
      nome: "Notebook",
      preco: "R$ 3000",
      descricao: "Notebook potente para estudos e trabalho",
      imagem: require("../../assets/images/not.png"),
    },
    {
      id: "2",
      nome: "Celular",
      preco: "R$ 2000",
      descricao: "Celular moderno com ótima câmera",
      imagem: require("../../assets/images/cel.png"),
    },
    {
      id: "3",
      nome: "Fone",
      preco: "R$ 300",
      descricao: "Fone de ouvido com alta qualidade de som",
      imagem: require("../../assets/images/fon.png"),
    },
    {
      id: "4",
      nome: "Mouse",
      preco: "R$ 150",
      descricao: "Mouse ergonômico para uso diário",
      imagem: require("../../assets/images/mouse.png"),
    },
    {
      id: "5",
      nome: "Teclado",
      preco: "R$ 250",
      descricao: "Teclado mecânico com iluminação RGB",
      imagem: require("../../assets/images/teclado.png"),
    },
  ];

  function mostrarAlerta(nome: string, preco: string) {
    Alert.alert("Produto adicionado!", `${nome}\nPreço: ${preco}`);
  }

  function renderItem({ item }: any) {
    return (
      <TouchableOpacity
        style={styles.card}
        onPress={() => mostrarAlerta(item.nome, item.preco)}
      >
        <Image source={item.imagem} style={styles.image} />

        <Text style={styles.nome}>{item.nome}</Text>
        <Text style={styles.preco}>{item.preco}</Text>
        <Text style={styles.descricao}>{item.descricao}</Text>
      </TouchableOpacity>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Olá, {user}</Text>

      <FlatList
        data={produtos}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
      />

      <TouchableOpacity
        style={styles.logout}
        onPress={() => router.push("/")}
      >
        <Text style={styles.logoutText}>Sair</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f4f6f8",
    padding: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 15,
  },
  card: {
    backgroundColor: "#fff",
    padding: 15,
    marginBottom: 15,
    borderRadius: 12,
    elevation: 4,
  },
  image: {
    width: "100%",
    height: 120,
    borderRadius: 10,
    marginBottom: 10,
    resizeMode: "contain",
  },
  nome: {
    fontSize: 16,
    fontWeight: "bold",
  },
  preco: {
    fontSize: 14,
    color: "#1e90ff",
    marginTop: 5,
  },
  descricao: {
    fontSize: 13,
    color: "#555",
    marginTop: 5,
  },
  logout: {
    backgroundColor: "#ff4d4d",
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 10,
  },
  logoutText: {
    color: "#fff",
    fontWeight: "bold",
  },
});