import { router } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { activites } from "../../data/activites";

export default function Accueil() {
  const total = activites.length;

  const completes = activites.filter(
    (a) => a.capacite - a.inscrits === 0,
  ).length;

  const disponibles = activites.filter(
    (a) => a.capacite - a.inscrits > 0,
  ).length;

  const placesRestantes = activites.reduce(
    (total, a) => total + (a.capacite - a.inscrits),
    0,
  );

  return (
    <View style={styles.container}>
      <Text style={styles.titre}>CampusActivités</Text>

      <Text style={styles.sousTitre}>Programme des activités du campus</Text>

      <View style={styles.stats}>
        <Text style={styles.stat}>Total : {total} activités</Text>
        <Text style={styles.stat}>Complètes : {completes}</Text>
        <Text style={styles.stat}>Disponibles : {disponibles}</Text>
        <Text style={styles.stat}>Places restantes : {placesRestantes}</Text>
      </View>

      <Pressable
        style={styles.bouton}
        onPress={() => router.push("/activites")}
      >
        <Text style={styles.boutonTexte}>Toutes les activités</Text>
      </Pressable>

      <Pressable
        style={styles.bouton}
        onPress={() =>
          router.push("/activites?categorie=atelier&disponibles=1")
        }
      >
        <Text style={styles.boutonTexte}>Ateliers disponibles</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F2F7FD",
    padding: 20,
    justifyContent: "center",
  },

  titre: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#003B7A",
    textAlign: "center",
  },

  sousTitre: {
    textAlign: "center",
    marginVertical: 20,
    color: "#555",
  },

  stats: {
    backgroundColor: "white",
    padding: 20,
    borderRadius: 12,
    marginBottom: 25,
  },

  stat: {
    fontSize: 17,
    marginVertical: 7,
    color: "#003B7A",
  },

  bouton: {
    backgroundColor: "#003B7A",
    padding: 15,
    borderRadius: 10,
    marginVertical: 8,
  },

  boutonTexte: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
  },
});
