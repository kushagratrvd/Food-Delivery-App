import { Ionicons } from "@expo/vector-icons";
import { useNavigation, DrawerActions } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import React from "react";
import {
  FlatList,
  ImageBackground,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import {
  getMinMenuPrice,
  restaurants,
  type Restaurant,
} from "../data/restaurants";
import { useCart } from "../context/CartContext";
import type { RestaurantParamList } from "../navigator/navigator";

import { ZOMATO_RED } from "../styles/colors";

type HomeNavigation = NativeStackNavigationProp<
  RestaurantParamList,
  "HomeList"
>;

export default function HomeScreen() {
  const navigation = useNavigation<HomeNavigation>();
  const { itemCount } = useCart();

  const openRestaurant = (restaurant: Restaurant) => {
    navigation.navigate("RestaurantDetails", {
      restaurantId: restaurant.id,
      restaurantName: restaurant.name,
      price: getMinMenuPrice(restaurant),
    });
  };

  const renderRestaurant = ({ item }: { item: Restaurant }) => (
    <Pressable
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
      onPress={() => openRestaurant(item)}
    >
      <ImageBackground
        source={{ uri: item.image }}
        style={styles.cardImage}
        imageStyle={styles.cardImageRadius}
      >
        <View style={styles.ratingBadge}>
          <Ionicons name="star" size={12} color="#FFFFFF" />
          <Text style={styles.ratingText}>{item.rating.toFixed(1)}</Text>
        </View>
      </ImageBackground>

      <View style={styles.cardBody}>
        <Text style={styles.restaurantName}>{item.name}</Text>
        <Text style={styles.restaurantMeta}>
          {item.cuisine} · {item.deliveryTime}
        </Text>
        <Text style={styles.restaurantAddress} numberOfLines={1}>
          {item.address}
        </Text>
        <Text style={styles.restaurantDescription} numberOfLines={2}>
          {item.description}
        </Text>
      </View>
    </Pressable>
  );

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <View style={styles.header}>
        <Pressable
          style={styles.menuButton}
          onPress={() => navigation.dispatch(DrawerActions.openDrawer())}
        >
          <Ionicons name="menu" size={20} color="#111827" />
        </Pressable>

        <View style={styles.locationWrap}>
          <Text style={styles.greeting}>Deliver to</Text>
          <View style={styles.locationRow}>
            <Ionicons name="location-sharp" size={16} color={ZOMATO_RED} />
            <Text style={styles.location}>HSR Layout, Bengaluru</Text>
            <Ionicons name="chevron-down" size={16} color="#6B7280" />
          </View>
        </View>

        <Pressable
          style={styles.cartButton}
          onPress={() => navigation.navigate("Cart")}
        >
          <Ionicons name="cart-outline" size={22} color="#111827" />
          {itemCount > 0 ? (
            <View style={styles.cartBadge}>
              <Text style={styles.cartBadgeText}>
                {itemCount > 9 ? "9+" : itemCount}
              </Text>
            </View>
          ) : null}
        </Pressable>
      </View>

      <Text style={styles.sectionTitle}>Restaurants near you</Text>

      <FlatList
        data={restaurants}
        keyExtractor={(item) => item.id}
        renderItem={renderRestaurant}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  header: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 16,
  },
  menuButton: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: "#F3F4F6",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  locationWrap: {
    flex: 1,
  },
  greeting: {
    color: "#6B7280",
    fontSize: 13,
  },
  locationRow: {
    alignItems: "center",
    flexDirection: "row",
    gap: 4,
    marginTop: 4,
  },
  location: {
    color: "#111827",
    fontSize: 16,
    fontWeight: "700",
  },
  cartButton: {
    alignItems: "center",
    backgroundColor: "#F3F4F6",
    borderRadius: 12,
    height: 44,
    justifyContent: "center",
    width: 44,
  },
  cartBadge: {
    alignItems: "center",
    backgroundColor: ZOMATO_RED,
    borderRadius: 10,
    height: 18,
    justifyContent: "center",
    minWidth: 18,
    paddingHorizontal: 4,
    position: "absolute",
    right: -4,
    top: -4,
  },
  cartBadgeText: {
    color: "#FFFFFF",
    fontSize: 10,
    fontWeight: "700",
  },
  sectionTitle: {
    color: "#111827",
    fontSize: 22,
    fontWeight: "700",
    paddingHorizontal: 20,
    marginBottom: 12,
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 24,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderColor: "#F3F4F6",
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: 16,
    overflow: "hidden",
  },
  cardPressed: {
    opacity: 0.95,
  },
  cardImage: {
    height: 180,
    justifyContent: "flex-end",
  },
  cardImageRadius: {
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
  },
  ratingBadge: {
    alignItems: "center",
    alignSelf: "flex-start",
    backgroundColor: "#16A34A",
    borderRadius: 6,
    flexDirection: "row",
    gap: 4,
    margin: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  ratingText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "700",
  },
  cardBody: {
    padding: 14,
  },
  restaurantName: {
    color: "#111827",
    fontSize: 18,
    fontWeight: "700",
  },
  restaurantMeta: {
    color: "#6B7280",
    fontSize: 14,
    marginTop: 4,
  },
  restaurantAddress: {
    color: "#9CA3AF",
    fontSize: 13,
    marginTop: 4,
  },
  restaurantDescription: {
    color: "#4B5563",
    fontSize: 13,
    lineHeight: 18,
    marginTop: 8,
  },
});
