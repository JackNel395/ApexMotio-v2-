import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

export default function Sidebar({ activeTab, setActiveTab }) {
  const router = useRouter();

  const navItems = [
    { name: "Home", icon: "home", route: "/dashboard" },
    { name: "Games", icon: "game-controller", route: "/mygames" },
    { name: "Streams", icon: "videocam", route: "/streams" },
    { name: "Profile", icon: "person", route: "/profile" },
  ];

  return (
    <View style={styles.sidebar}>
      <Text style={styles.sidebarTitle}>APEXMOTION</Text>
      {navItems.map((tab) => (
        <TouchableOpacity
          key={tab.name}
          style={[
            styles.sidebarItem,
            activeTab === tab.name && styles.sidebarItemActive,
          ]}
          onPress={() => {
            setActiveTab(tab.name);
            router.push(tab.route);
          }}
        >
          <Ionicons
            name={tab.icon}
            size={22}
            color={activeTab === tab.name ? "#e91e63" : "#ccc"}
          />
          <Text
            style={[
              styles.sidebarText,
              activeTab === tab.name && { color: "#e91e63" },
            ]}
          >
            {tab.name}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  sidebar: {
    width: 200,
    backgroundColor: "#1E1E1E",
    paddingTop: 30,
    paddingHorizontal: 16,
    borderRightWidth: 1,
    borderRightColor: "#222",
  },
  sidebarTitle: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 30,
    textAlign: "center",
  },
  sidebarItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderRadius: 8,
    marginBottom: 8,
  },
  sidebarItemActive: {
    backgroundColor: "rgba(233,30,99,0.15)",
  },
  sidebarText: {
    color: "#ccc",
    fontSize: 16,
    marginLeft: 12,
  },
});
