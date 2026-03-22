import { useRouter } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Erro() {
    const router = useRouter();

    return (
        <View style={styles.container}>
            <Text style={styles.errorText}>E-mail ou senha incorretos. Tente novamente.</Text>

            <TouchableOpacity style={styles.button} onPress={() => router.push("/")}>
                <Text style={styles.buttonText}>Voltar</Text>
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
    errorText: {
        fontSize: 18,
        color: "#ff0000",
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