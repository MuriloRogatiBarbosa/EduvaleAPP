import { useRouter } from "expo-router";
import { useState } from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Input from "../../components/Input";

export default function Login() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const router = useRouter();

  function handleLogin() {
    if (email === "aluno@eduvale.com.br" && senha === "123456") {
      router.push({
        pathname: "/painelAluno",
        params: { user: email }
      });
    } 
    else if (email === "admin@eduvale.com.br" && senha === "654321") {
      router.push({
        pathname: "/painelAdmin",
        params: { user: email }
      });
    } 
    else {
      router.push("/erro");
    }
  }

  return (
    <View style={styles.container}>
      <Image source={require("../../assets/images/F.png")} style={styles.logo} />

      <Input placeholder="E-mail" onChangeText={setEmail} />
      <Input 
        placeholder="Senha"
        secureTextEntry
        onChangeText={setSenha}
      />

      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>Entrar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f4f6f8"
  },
  logo: {
    width: 800,
    height: 150,
    marginBottom: 20
  },
  button: {
    backgroundColor: "#1e90ff",
    padding: 15,
    borderRadius: 10,
    width: "80%",
    alignItems: "center"
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold"
  }
});