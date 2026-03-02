import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Switch,
  ScrollView,
} from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

export default function Settings() {
  const router = useRouter();

  const [darkMode, setDarkMode] = useState(true);
  const [notifications, setNotifications] = useState(true);

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Settings</Text>

        <View style={{ width: 24 }} />
      </View>

      {/* Profile Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Account</Text>

        <TouchableOpacity style={styles.optionRow}>
          <Ionicons name="person-outline" size={20} color="#2873BF" />
          <Text style={styles.optionText}>Edit Profile</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.optionRow}>
          <Ionicons name="lock-closed-outline" size={20} color="#2873BF" />
          <Text style={styles.optionText}>Change Password</Text>
        </TouchableOpacity>
      </View>

      {/* Preferences Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Preferences</Text>

        <View style={styles.optionRow}>
          <Ionicons name="moon-outline" size={20} color="#ee2ea8" />
          <Text style={styles.optionText}>Dark Mode</Text>
          <Switch
            value={darkMode}
            onValueChange={() => setDarkMode(!darkMode)}
            thumbColor={darkMode ? "#2873BF" : "#ccc"}
          />
        </View>

        <View style={styles.optionRow}>
          <Ionicons name="notifications-outline" size={20} color="#ee2ea8" />
          <Text style={styles.optionText}>Notifications</Text>
          <Switch
            value={notifications}
            onValueChange={() => setNotifications(!notifications)}
            thumbColor={notifications ? "#2873BF" : "#ccc"}
          />
        </View>
      </View>

      {/* Other Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>More</Text>

        <TouchableOpacity style={styles.optionRow}>
          <Ionicons name="information-circle-outline" size={20} color="#2873BF" />
          <Text style={styles.optionText}>About Us</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.optionRow, styles.logoutRow]}
          onPress={() => router.replace("/profile")}
        >
          <Ionicons name="log-out-outline" size={20} color="red" />
          <Text style={[styles.optionText, { color: "red" }]}>
            Log Out
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0A0A0A",
    paddingHorizontal: 20,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 20,
  },
  headerTitle: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "bold",
  },
  section: {
    marginTop: 20,
    backgroundColor: "#141212",
    borderRadius: 12,
    padding: 15,
  },
  sectionTitle: {
    color: "#aaa",
    fontSize: 14,
    marginBottom: 15,
    textTransform: "uppercase",
  },
  optionRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 12,
  },
  optionText: {
    flex: 1,
    color: "#fff",
    marginLeft: 15,
    fontSize: 16,
  },
  logoutRow: {
    borderTopWidth: 1,
    borderTopColor: "#222",
    marginTop: 10,
    paddingTop: 15,
  },
});
