import { CommonActions, useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useCart } from "../context/CartContext";
import type { RestaurantStackParamList } from "../navigator/navigator";

import { ZOMATO_RED } from "../styles/colors";

type CartNavigation = NativeStackNavigationProp<
  RestaurantStackParamList,
  "Cart"
>;

export default function CartScreen() {
  const navigation = useNavigation<CartNavigation>();
  const { items, total, clearCart } = useCart();

  const handleContinueShopping = () => {
    navigation.goBack();
  };

  const handlePlaceOrder = () => {
    clearCart();
    navigation.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [{ name: "HomeList" }],
      }),
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={["bottom"]}>
      {items.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyTitle}>Your cart is empty</Text>
          <Text style={styles.emptySubtitle}>
            Add dishes from a restaurant to get started.
          </Text>
          <Pressable style={styles.primaryButton} onPress={handleContinueShopping}>
            <Text style={styles.primaryButtonText}>Browse restaurants</Text>
          </Pressable>
        </View>
      ) : (
        <>
          <FlatList
            data={items}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.list}
            renderItem={({ item }) => (
              <View style={styles.row}>
                <View style={styles.rowInfo}>
                  <Text style={styles.itemName}>{item.name}</Text>
                  <Text style={styles.itemMeta}>
                    {item.restaurantName} · Qty {item.quantity}
                  </Text>
                </View>
                <Text style={styles.itemPrice}>
                  ₹{item.price * item.quantity}
                </Text>
              </View>
            )}
          />

          <View style={styles.footer}>
            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Total</Text>
              <Text style={styles.totalValue}>₹{total}</Text>
            </View>

            <Pressable style={styles.secondaryButton} onPress={handleContinueShopping}>
              <Text style={styles.secondaryButtonText}>Continue shopping</Text>
            </Pressable>

            <Pressable style={styles.primaryButton} onPress={handlePlaceOrder}>
              <Text style={styles.primaryButtonText}>Place order</Text>
            </Pressable>
          </View>
        </>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  list: {
    padding: 20,
    paddingBottom: 160,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
    paddingVertical: 14,
  },
  rowInfo: {
    flex: 1,
    paddingRight: 12,
  },
  itemName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
  },
  itemMeta: {
    color: "#6B7280",
    fontSize: 13,
    marginTop: 4,
  },
  itemPrice: {
    fontSize: 16,
    fontWeight: "700",
    color: "#111827",
  },
  footer: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: "#F3F4F6",
    backgroundColor: "#FFFFFF",
  },
  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: "600",
    color: "#111827",
  },
  totalValue: {
    fontSize: 20,
    fontWeight: "700",
    color: ZOMATO_RED,
  },
  primaryButton: {
    backgroundColor: ZOMATO_RED,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: "center",
    marginTop: 8,
  },
  primaryButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },
  secondaryButton: {
    borderColor: ZOMATO_RED,
    borderRadius: 12,
    borderWidth: 1,
    paddingVertical: 14,
    alignItems: "center",
  },
  secondaryButtonText: {
    color: ZOMATO_RED,
    fontSize: 16,
    fontWeight: "700",
  },
  emptyState: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#111827",
  },
  emptySubtitle: {
    color: "#6B7280",
    fontSize: 14,
    marginTop: 8,
    textAlign: "center",
  },
});
