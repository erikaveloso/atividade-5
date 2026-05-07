import { router } from "expo-router";
import { Button, StyleSheet, Text, View } from "react-native";

export default function Home() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Tela Home</Text>

      <Button title="Abrir Item 1" onPress={() => router.push("/details/1")} />

      <View style={{ height: 16 }} />

      <Button title="Abrir Item 2" onPress={() => router.push("/details/2")} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 24,
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 24,
    textAlign: "center",
  },
});
