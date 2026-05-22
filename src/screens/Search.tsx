import { useState } from "react";
import { FlatList, StyleSheet, Text, TextInput, View, Pressable } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { DrawerActions, useNavigation } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";

import { restaurants } from "../data/restaurants";

import { ZOMATO_RED } from "../styles/colors";

export default function SearchScreen() {
  const [query, setQuery] = useState("");
  const navigation = useNavigation<any>();

  const results = restaurants.filter((restaurant) => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) {
      return true;
    }
    return (
      restaurant.name.toLowerCase().includes(normalized) ||
      restaurant.cuisine.toLowerCase().includes(normalized)
    );
  });

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <View style={styles.headerRow}>
        <Pressable style={styles.menuButton} onPress={() => navigation.dispatch(DrawerActions.openDrawer())}>
          <Ionicons name="menu" size={20} color="#111827" />
        </Pressable>
        <Text style={styles.title}>Search</Text>
      </View>
      <TextInput
        style={styles.input}
        placeholder="Search restaurants or cuisines"
        placeholderTextColor="#9CA3AF"
        value={query}
        onChangeText={setQuery}
      />

      <FlatList
        data={results}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.meta}>
              {item.cuisine} · ★ {item.rating}
            </Text>
          </View>
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>No restaurants match your search.</Text>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: "#111827",
    marginTop: 8,
    marginBottom: 16,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 8,
  },
  menuButton: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  input: {
    backgroundColor: "#F9FAFB",
    borderColor: "#E5E7EB",
    borderRadius: 12,
    borderWidth: 1,
    fontSize: 16,
    marginBottom: 16,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  list: {
    paddingBottom: 24,
  },
  card: {
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
    paddingVertical: 14,
  },
  name: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
  },
  meta: {
    color: "#6B7280",
    fontSize: 13,
    marginTop: 4,
  },
  empty: {
    color: "#6B7280",
    textAlign: "center",
    marginTop: 24,
  },
});
