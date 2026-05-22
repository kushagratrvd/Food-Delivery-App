import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HelpScreen() {
  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <Text style={styles.title}>Help</Text>
      <View style={styles.card}>
        <Text style={styles.question}>How do I place an order?</Text>
        <Text style={styles.answer}>
          Browse restaurants on Home, open a restaurant, add items to cart, and
          checkout from the Cart screen.
        </Text>
      </View>
      <View style={styles.card}>
        <Text style={styles.question}>How does deep linking work?</Text>
        <Text style={styles.answer}>
          Open foodapp://restaurant/1 to jump directly to a restaurant detail
          screen when logged in.
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 20,
  },
  card: {
    backgroundColor: "#F9FAFB",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  question: {
    fontSize: 16,
    fontWeight: "700",
    color: "#111827",
  },
  answer: {
    color: "#6B7280",
    fontSize: 14,
    lineHeight: 20,
    marginTop: 8,
  },
});
