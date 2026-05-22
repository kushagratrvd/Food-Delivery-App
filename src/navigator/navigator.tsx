import { Ionicons } from "@expo/vector-icons";
import {
  createDrawerNavigator,
  DrawerContentScrollView,
  DrawerItem,
  DrawerItemList,
  type DrawerContentComponentProps,
} from "@react-navigation/drawer";
import {
  CommonActions,
  createNavigationContainerRef,
  getFocusedRouteNameFromRoute,
  NavigationContainer,
  type NavigatorScreenParams,
} from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React from "react";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";

import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import CartScreen from "../screens/Cart";
import DetailScreen from "../screens/DetailScreen";
import HelpScreen from "../screens/HelpScreen";
import HomeScreen from "../screens/HomeList";
import LoginScreen from "../screens/Login";
import OnboardingScreen from "../screens/Onboarding";
import OrdersScreen from "../screens/Orders";
import ProfileScreen from "../screens/Profile";
import SearchScreen from "../screens/Search";
import SettingsScreen from "../screens/Settings";

import { ZOMATO_RED } from "../styles/colors";
const HEADER_BACK_LABEL = "Back";

export type RestaurantStackParamList = {
  HomeList: undefined;
  RestaurantDetails: {
    restaurantId: string;
    restaurantName?: string;
    price?: number;
  };
  Cart: undefined;
};

export type AuthStackParamList = {
  Onboarding: undefined;
  Login: undefined;
};

export type TabParamList = {
  HomeTab: NavigatorScreenParams<RestaurantStackParamList>;
  Search: undefined;
  Orders: undefined;
  Profile: undefined;
};

export type DrawerParamList = {
  MainTabs: NavigatorScreenParams<TabParamList>;
  MyOrders: undefined;
  Settings: undefined;
  Help: undefined;
};

export type RootStackParamList = {
  Auth: NavigatorScreenParams<AuthStackParamList>;
  Main: NavigatorScreenParams<DrawerParamList>;
};

/** @deprecated Use RestaurantStackParamList */
export type RestaurantParamList = RestaurantStackParamList;

const RootStack = createNativeStackNavigator<RootStackParamList>();
const AuthStack = createNativeStackNavigator<AuthStackParamList>();
const RestaurantStack = createNativeStackNavigator<RestaurantStackParamList>();
const Tab = createBottomTabNavigator<TabParamList>();
const Drawer = createDrawerNavigator<DrawerParamList>();

export const navigationRef = createNavigationContainerRef<RootStackParamList>();

const stackHeaderOptions = {
  headerStyle: { backgroundColor: ZOMATO_RED },
  headerTintColor: "#FFFFFF",
  headerTitleStyle: { fontWeight: "700" as const },
  headerBackTitle: HEADER_BACK_LABEL,
  headerShadowVisible: false,
  animation: "slide_from_right" as const,
};

const linking = {
  prefixes: ["foodapp://", "fooddeliveryapp://"],
  config: {
    screens: {
      Auth: {
        screens: {
          Onboarding: "onboarding",
          Login: "login",
        },
      },
      Main: {
        screens: {
          MainTabs: {
            screens: {
              HomeTab: {
                screens: {
                  HomeList: "home",
                  RestaurantDetails: "restaurant/:restaurantId",
                  Cart: "cart",
                },
              },
              Search: "search",
              Orders: "orders",
              Profile: "profile",
            },
          },
          MyOrders: "my-orders",
          Settings: "settings",
          Help: "help",
        },
      },
    },
  },
};

function LoadingScreen() {
  return (
    <View style={styles.loading}>
      <ActivityIndicator size="large" color={ZOMATO_RED} />
    </View>
  );
}

function CustomDrawerContent(props: DrawerContentComponentProps) {
  const { signOut, userName } = useAuth();

  const handleLogout = async () => {
    await signOut();
    if (navigationRef.isReady()) {
      navigationRef.dispatch(
        CommonActions.reset({
          index: 0,
          routes: [
            {
              name: "Auth",
              state: {
                routes: [{ name: "Login" }],
                index: 0,
              },
            },
          ],
        }),
      );
    }
  };

  return (
    <DrawerContentScrollView {...props} contentContainerStyle={styles.drawerScroll}>
      <View style={styles.drawerHeader}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {userName.charAt(0).toUpperCase()}
          </Text>
        </View>
        <Text style={styles.drawerName}>{userName}</Text>
        <Text style={styles.drawerSubtitle}>Premium member</Text>
      </View>
      <DrawerItemList {...props} />
      <DrawerItem
        label="Logout"
        onPress={handleLogout}
        icon={({ color, size }) => (
          <Ionicons name="log-out-outline" color={color} size={size} />
        )}
      />
    </DrawerContentScrollView>
  );
}

function RestaurantStackNavigator() {
  return (
    <RestaurantStack.Navigator screenOptions={stackHeaderOptions}>
      <RestaurantStack.Screen
        name="HomeList"
        component={HomeScreen}
        options={{ headerShown: false }}
      />
      <RestaurantStack.Screen
        name="RestaurantDetails"
        component={DetailScreen}
        options={({ route }) => ({
          title: route.params.restaurantName ?? "Restaurant",
        })}
      />
      <RestaurantStack.Screen
        name="Cart"
        component={CartScreen}
        options={{ title: "Your Cart" }}
      />
    </RestaurantStack.Navigator>
  );
}

function TabNavigator() {
  const { itemCount } = useCart();
  const insets = useSafeAreaInsets();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: ZOMATO_RED,
        tabBarInactiveTintColor: "#9CA3AF",
        tabBarStyle: {
          backgroundColor: "#FFFFFF",
          borderTopColor: "#F3F4F6",
          height: 60 + insets.bottom,
          paddingBottom: Math.max(6, insets.bottom),
          paddingTop: 6,
        },
        tabBarIcon: ({ color, size }) => {
          const iconMap: Record<
            keyof TabParamList,
            keyof typeof Ionicons.glyphMap
          > = {
            HomeTab: "home-outline",
            Search: "search-outline",
            Orders: "receipt-outline",
            Profile: "person-outline",
          };
          return (
            <Ionicons name={iconMap[route.name]} size={size} color={color} />
          );
        },
      })}
    >
      <Tab.Screen
        name="HomeTab"
        component={RestaurantStackNavigator}
        options={({ route }) => {
          const routeName =
            getFocusedRouteNameFromRoute(route) ?? "HomeList";
          const hideTabBar = ["RestaurantDetails", "Cart"].includes(routeName);

          return {
            title: "Home",
            tabBarStyle: hideTabBar ? { display: "none" } : undefined,
          };
        }}
      />
      <Tab.Screen
        name="Search"
        component={SearchScreen}
        options={{ title: "Search" }}
      />
      <Tab.Screen
        name="Orders"
        component={OrdersScreen}
        options={{
          title: "Orders",
          tabBarBadge: itemCount > 0 ? itemCount : undefined,
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          title: "Profile",
          headerShown: false,
        }}
      />
    </Tab.Navigator>
  );
}

function DrawerNavigator() {
  return (
    <Drawer.Navigator
      drawerContent={(props) => <CustomDrawerContent {...props} />}
      screenOptions={{
        headerShown: false,
        drawerActiveTintColor: ZOMATO_RED,
        swipeEnabled: false,
      }}
    >
      <Drawer.Screen
        name="MainTabs"
        component={TabNavigator}
        options={{ title: "Home" }}
      />
      <Drawer.Screen
        name="MyOrders"
        component={OrdersScreen}
        options={{
          title: "My Orders",
          drawerIcon: ({ color, size }) => (
            <Ionicons name="receipt-outline" color={color} size={size} />
          ),
        }}
      />
      <Drawer.Screen
        name="Settings"
        component={SettingsScreen}
        options={{
          title: "Settings",
          drawerIcon: ({ color, size }) => (
            <Ionicons name="settings-outline" color={color} size={size} />
          ),
        }}
      />
      <Drawer.Screen
        name="Help"
        component={HelpScreen}
        options={{
          title: "Help",
          drawerIcon: ({ color, size }) => (
            <Ionicons name="help-circle-outline" color={color} size={size} />
          ),
        }}
      />
    </Drawer.Navigator>
  );
}

function AuthStackNavigator() {
  const { hasOnboarded } = useAuth();

  return (
    <AuthStack.Navigator
      screenOptions={{
        ...stackHeaderOptions,
        headerShown: false,
        animation: "fade",
      }}
      initialRouteName={hasOnboarded ? "Login" : "Onboarding"}
    >
      <AuthStack.Screen name="Onboarding" component={OnboardingScreen} />
      <AuthStack.Screen name="Login" component={LoginScreen} />
    </AuthStack.Navigator>
  );
}

function RootNavigator() {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return <LoadingScreen />;
  }

  return (
    <RootStack.Navigator screenOptions={{ headerShown: false }}>
      {isAuthenticated ? (
        <RootStack.Screen name="Main" component={DrawerNavigator} />
      ) : (
        <RootStack.Screen name="Auth" component={AuthStackNavigator} />
      )}
    </RootStack.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <NavigationContainer ref={navigationRef} linking={linking}>
      <RootNavigator />
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  loading: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFFFFF",
  },
  drawerScroll: {
    paddingTop: 24,
  },
  drawerHeader: {
    paddingHorizontal: 20,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
    marginBottom: 8,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: ZOMATO_RED,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  avatarText: {
    color: "#FFFFFF",
    fontSize: 28,
    fontWeight: "700",
  },
  drawerName: {
    fontSize: 18,
    fontWeight: "700",
    color: "#111827",
  },
  drawerSubtitle: {
    fontSize: 13,
    color: "#6B7280",
    marginTop: 4,
  },
});
