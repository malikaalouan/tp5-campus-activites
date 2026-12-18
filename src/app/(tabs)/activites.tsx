import { router, useLocalSearchParams } from "expo-router";
import { FlatList, StyleSheet, Text, View } from "react-native";
import CarteActivite from "../../components/CarteActivite";
import { activites } from "../../data/activites";

export default function Activites() {
  const { categorie, disponibles } = useLocalSearchParams<{
    categorie?: string;
    disponibles?: string;
  }>();

  const listeFiltree = activites.filter((a) => {
    const correspondCategorie =
      categorie === undefined ||
      a.categorie.toLowerCase() === categorie.toLowerCase();

    const correspondDisponibilite =
      disponibles !== "1" || a.capacite - a.inscrits > 0;

    return correspondCategorie && correspondDisponibilite;
  });

  return (
    <View style={styles.container}>
      <Text style={styles.titre}>Liste des activités</Text>

      <Text style={styles.nombre}>{listeFiltree.length} activité(s)</Text>

      <FlatList
        data={listeFiltree}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <CarteActivite
            activite={item}
            onPress={() => router.push(`/activites/${item.id}`)}
          />
        )}
        ListEmptyComponent={
          <Text style={styles.vide}>
            Aucune activité ne correspond aux filtres.
          </Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F2F7FD",
    paddingTop: 15,
  },

  titre: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#003B7A",
    textAlign: "center",
    marginVertical: 15,
  },

  nombre: {
    textAlign: "center",
    color: "#555",
    marginBottom: 10,
  },

  vide: {
    textAlign: "center",
    fontSize: 16,
    color: "red",
    marginTop: 30,
  },
});
