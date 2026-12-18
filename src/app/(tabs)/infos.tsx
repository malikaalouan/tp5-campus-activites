import { StyleSheet, Text, View } from "react-native";

export default function Infos() {
  return (
    <View style={styles.container}>
      <Text style={styles.titre}>Informations</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Faculté :</Text>
        <Text style={styles.texte}>
          Faculté des Sciences Appliquées – Ouarzazate
        </Text>

        <Text style={styles.label}>Module :</Text>
        <Text style={styles.texte}>IAIL S5 – Développement mobile</Text>

        <Text style={styles.label}>Application :</Text>
        <Text style={styles.texte}>CampusActivités</Text>

        <Text style={styles.label}>Source des données :</Text>
        <Text style={styles.texte}>
          Données locales stockées dans le projet.
        </Text>
      </View>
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
    fontSize: 26,
    fontWeight: "bold",
    color: "#003B7A",
    textAlign: "center",
    marginBottom: 25,
  },

  card: {
    backgroundColor: "white",
    padding: 20,
    borderRadius: 12,
    elevation: 3,
  },

  label: {
    fontWeight: "bold",
    fontSize: 16,
    color: "#003B7A",
    marginTop: 15,
  },

  texte: {
    fontSize: 15,
    color: "#444",
    marginTop: 5,
  },
});
