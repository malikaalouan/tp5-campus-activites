import { Tabs } from "expo-router";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerStyle: {
          backgroundColor: "#003B7A",
        },
        headerTintColor: "#FFFFFF",
        tabBarActiveTintColor: "#003B7A",
        tabBarInactiveTintColor: "gray",
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Accueil",
          headerTitle: "CampusActivités",
        }}
      />

      <Tabs.Screen
        name="activites"
        options={{
          title: "Activités",
        }}
      />

      <Tabs.Screen
        name="infos"
        options={{
          title: "Infos",
        }}
      />
    </Tabs>
  );
}
