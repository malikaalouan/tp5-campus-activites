import { Pressable, StyleSheet, Text } from "react-native";
import { Activite } from "../data/activites";

type Props = {
  activite: Activite;
  onPress: () => void;
};

export default function CarteActivite({ activite, onPress }: Props) {
  const restantes = activite.capacite - activite.inscrits;
  const complete = restantes === 0;

  return (
    <Pressable style={styles.card} onPress={onPress}>
      <Text style={styles.titre}>{activite.titre}</Text>

      <Text style={styles.categorie}>Catégorie : {activite.categorie}</Text>

      <Text style={styles.places}>{restantes} places restantes</Text>

      <Text style={[styles.statut, complete ? styles.rouge : styles.vert]}>
        {complete ? "Complet" : "Disponible"}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    padding: 16,
    marginVertical: 8,
    marginHorizontal: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#D5DFEA",
    elevation: 2,
  },

  titre: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#003B7A",
    marginBottom: 8,
  },

  categorie: {
    fontSize: 14,
    color: "#555",
  },

  places: {
    fontSize: 15,
    marginTop: 8,
  },

  statut: {
    marginTop: 8,
    fontWeight: "bold",
  },

  vert: {
    color: "green",
  },

  rouge: {
    color: "red",
  },
});
