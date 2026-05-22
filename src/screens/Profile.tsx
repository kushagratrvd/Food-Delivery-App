import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import type { DrawerNavigationProp } from "@react-navigation/drawer";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useAuth } from "../context/AuthContext";
import type { DrawerParamList } from "../navigator/navigator";

const ZOMATO_RED = "#E23744";

type ProfileNavigation = DrawerNavigationProp<DrawerParamList, "MainTabs">;

export default function ProfileScreen() {
  const navigation = useNavigation<ProfileNavigation>();
  const { userName } = useAuth();

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <View style={styles.header}>
        <Pressable
          style={styles.menuButton}
          onPress={() => navigation.openDrawer()}
        >
          <Ionicons name="menu" size={24} color="#111827" />
        </Pressable>
        <Text style={styles.title}>Profile</Text>
      </View>

      <View style={styles.profileCard}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{userName.charAt(0).toUpperCase()}</Text>
        </View>
        <Text style={styles.name}>{userName}</Text>
        <Text style={styles.email}>demo.user@zomato.com</Text>
      </View>

      <Text style={styles.hint}>
        Tap the menu icon to open the drawer for My Orders, Settings, Help, and
        Logout.
      </Text>

      <Pressable
        style={styles.drawerButton}
        onPress={() => navigation.openDrawer()}
      >
        <Ionicons name="grid-outline" size={20} color="#FFFFFF" />
        <Text style={styles.drawerButtonText}>Open drawer menu</Text>
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 20,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginTop: 8,
    marginBottom: 24,
  },
  menuButton: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: "#F3F4F6",
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: "#111827",
  },
  profileCard: {
    alignItems: "center",
    backgroundColor: "#F9FAFB",
    borderRadius: 16,
    padding: 24,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: ZOMATO_RED,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: {
    color: "#FFFFFF",
    fontSize: 32,
    fontWeight: "700",
  },
  name: {
    fontSize: 22,
    fontWeight: "700",
    color: "#111827",
    marginTop: 16,
  },
  email: {
    color: "#6B7280",
    marginTop: 4,
  },
  hint: {
    color: "#6B7280",
    fontSize: 14,
    lineHeight: 20,
    marginTop: 24,
  },
  drawerButton: {
    backgroundColor: ZOMATO_RED,
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    marginTop: 20,
    paddingVertical: 14,
  },
  drawerButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },
});
