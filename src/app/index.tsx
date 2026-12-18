import { router } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function Index() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>CampusActivités</Text>

      <Text style={styles.subtitle}>Programme des activités du campus</Text>

      <Pressable
        style={styles.button}
        onPress={() => router.push("/activites")}
      >
        <Text style={styles.buttonText}>Découvrir les activités</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F2F7FD",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#003B7A",
  },
  subtitle: {
    fontSize: 16,
    marginVertical: 20,
    color: "#555",
  },
  button: {
    backgroundColor: "#003B7A",
    padding: 15,
    borderRadius: 10,
  },
  buttonText: {
    color: "white",
    fontWeight: "bold",
  },
});
