import { Ionicons } from "@expo/vector-icons";
import type { RouteProp } from "@react-navigation/native";
import { useNavigation, useRoute } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import {
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useCart } from "../context/CartContext";
import { ZOMATO_RED } from "../styles/colors";
import { getRestaurantById } from "../data/restaurants";
import type { RestaurantStackParamList } from "../navigator/navigator";

type DetailRoute = RouteProp<RestaurantStackParamList, "RestaurantDetails">;
type DetailNavigation = NativeStackNavigationProp<
  RestaurantStackParamList,
  "RestaurantDetails"
>;

export default function DetailScreen() {
  const navigation = useNavigation<DetailNavigation>();
  const route = useRoute<DetailRoute>();
  const { addToCart, itemCount } = useCart();

  const { restaurantId } = route.params;
  const restaurant = getRestaurantById(restaurantId);
  const restaurantName =
    route.params.restaurantName ?? restaurant?.name ?? "Restaurant";
  const price =
    route.params.price ??
    (restaurant ? Math.min(...restaurant.menu.map((m) => m.price)) : 0);

  const handleAddToCart = (menuItem: {
    id: string;
    name: string;
    price: number;
  }) => {
    addToCart({
      id: menuItem.id,
      restaurantId,
      restaurantName,
      name: menuItem.name,
      price: menuItem.price,
    });
  };

  return (
    <View style={styles.container}>
      {restaurant ? (
        <Image source={{ uri: restaurant.image }} style={styles.hero} />
      ) : null}

      <View style={styles.summary}>
        <Text style={styles.title}>{restaurantName}</Text>
        <Text style={styles.priceLabel}>
          Starts at ₹{price}
        </Text>
        {restaurant ? (
          <Text style={styles.meta}>
            {restaurant.cuisine} · {restaurant.deliveryTime} · ★{" "}
            {restaurant.rating}
          </Text>
        ) : null}
        {restaurant ? (
          <Text style={styles.description}>{restaurant.description}</Text>
        ) : null}
      </View>

      <Text style={styles.menuTitle}>Menu</Text>

      <FlatList
        data={restaurant?.menu ?? []}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.menuList}
        renderItem={({ item }) => (
          <View style={styles.menuItem}>
            <View style={styles.menuInfo}>
              <Text style={styles.menuName}>{item.name}</Text>
              <Text style={styles.menuDescription}>{item.description}</Text>
              <Text style={styles.menuPrice}>₹{item.price}</Text>
            </View>
            <Pressable
              style={styles.addButton}
              onPress={() => handleAddToCart(item)}
            >
              <Text style={styles.addButtonText}>Add</Text>
            </Pressable>
          </View>
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>Menu unavailable for this restaurant.</Text>
        }
      />

      <SafeAreaView edges={["bottom"]} style={styles.footer}>
        <Pressable
          style={styles.cartBar}
          onPress={() => navigation.navigate("Cart")}
        >
          <Ionicons name="cart" size={20} color="#FFFFFF" />
          <Text style={styles.cartBarText}>
            {itemCount > 0 ? `View cart (${itemCount})` : "Go to cart"}
          </Text>
        </Pressable>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  hero: {
    height: 220,
    width: "100%",
  },
  summary: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: "#111827",
  },
  priceLabel: {
    color: ZOMATO_RED,
    fontSize: 16,
    fontWeight: "700",
    marginTop: 6,
  },
  meta: {
    color: "#6B7280",
    fontSize: 14,
    marginTop: 6,
  },
  description: {
    color: "#4B5563",
    fontSize: 14,
    lineHeight: 20,
    marginTop: 10,
  },
  menuTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#111827",
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  menuList: {
    paddingHorizontal: 20,
    paddingBottom: 120,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
    paddingVertical: 14,
    gap: 12,
  },
  menuInfo: {
    flex: 1,
  },
  menuName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
  },
  menuDescription: {
    color: "#6B7280",
    fontSize: 13,
    marginTop: 4,
  },
  menuPrice: {
    color: "#111827",
    fontWeight: "700",
    marginTop: 6,
  },
  addButton: {
    borderColor: ZOMATO_RED,
    borderRadius: 8,
    borderWidth: 1,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  addButtonText: {
    color: ZOMATO_RED,
    fontWeight: "700",
  },
  empty: {
    color: "#6B7280",
    paddingVertical: 24,
    textAlign: "center",
  },
  footer: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "#FFFFFF",
    borderTopWidth: 1,
    borderTopColor: "#F3F4F6",
  },
  cartBar: {
    backgroundColor: ZOMATO_RED,
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    margin: 16,
    paddingVertical: 14,
  },
  cartBarText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },
});
