import { router, useLocalSearchParams } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { activites } from "../../data/activites";

export default function DetailActivite() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const activite = activites.find((a) => a.id === id);

  const retour = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/activites");
    }
  };

  if (!activite) {
    return (
      <View style={styles.container}>
        <Text style={styles.erreur}>Activité introuvable</Text>

        <Pressable style={styles.bouton} onPress={retour}>
          <Text style={styles.boutonTexte}>Retour</Text>
        </Pressable>
      </View>
    );
  }

  const restantes = activite.capacite - activite.inscrits;
  const complete = restantes === 0;

  return (
    <View style={styles.container}>
      <Text style={styles.titre}>{activite.titre}</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Identifiant :</Text>
        <Text style={styles.texte}>{activite.id}</Text>

        <Text style={styles.label}>Catégorie :</Text>
        <Text style={styles.texte}>{activite.categorie}</Text>

        <Text style={styles.label}>Lieu :</Text>
        <Text style={styles.texte}>{activite.lieu}</Text>

        <Text style={styles.label}>Description :</Text>
        <Text style={styles.texte}>{activite.description}</Text>

        <Text style={styles.label}>Capacité :</Text>
        <Text style={styles.texte}>{activite.capacite}</Text>

        <Text style={styles.label}>Inscrits :</Text>
        <Text style={styles.texte}>{activite.inscrits}</Text>

        <Text style={styles.label}>Places restantes :</Text>
        <Text style={styles.texte}>{restantes}</Text>

        <Text style={[styles.statut, complete ? styles.rouge : styles.vert]}>
          {complete ? "Complet" : "Disponible"}
        </Text>
      </View>

      <Pressable style={styles.bouton} onPress={retour}>
        <Text style={styles.boutonTexte}>Retour</Text>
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
    fontSize: 25,
    fontWeight: "bold",
    color: "#003B7A",
    textAlign: "center",
    marginBottom: 20,
  },

  card: {
    backgroundColor: "white",
    padding: 20,
    borderRadius: 12,
    elevation: 3,
  },

  label: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#003B7A",
    marginTop: 10,
  },

  texte: {
    fontSize: 15,
    color: "#444",
    marginTop: 4,
  },

  statut: {
    fontSize: 17,
    fontWeight: "bold",
    marginTop: 15,
  },

  vert: {
    color: "green",
  },

  rouge: {
    color: "red",
  },

  erreur: {
    fontSize: 22,
    color: "red",
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 25,
  },

  bouton: {
    backgroundColor: "#003B7A",
    padding: 15,
    borderRadius: 10,
    marginTop: 20,
  },

  boutonTexte: {
    color: "white",
    fontSize: 16,
    textAlign: "center",
    fontWeight: "bold",
  },
});
