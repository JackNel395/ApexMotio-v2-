import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  SafeAreaView,
  TextInput,
  useWindowDimensions,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import Sidebar from "./sidebar"; // ✅ shared sidebar

export default function StreamsPage() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const isMobile = width < 768;

  const [activeTab, setActiveTab] = useState("Streams");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const categories = [
    { name: "All", icon: "grid" },
    { name: "FPS", icon: "speedometer" },
    { name: "MOBA", icon: "people" },
    { name: "Battle Royale", icon: "skull" },
    { name: "RPG", icon: "shield" },
  ];

  const streams = [
    { streamer: "Shroud", game: "Valorant", img: "https://i.ytimg.com/vi/XP2MS-_wuEA/hq720.jpg", viewers: "25k", category: "FPS" },
    { streamer: "Pokimane", game: "League of Legends", img: "https://static-cdn.jtvnw.net/twitch-clips-thumbnails-prod/TenderAbrasiveMacaroniMikeHogu-YGgMyglORyAWiubY/e7f605a8-c931-4720-a9a5-57abdfce3c13/preview.jpg", viewers: "18k", category: "MOBA" },
    { streamer: "Ninja", game: "Fortnite", img: "https://i.ytimg.com/vi/DDIT6oJSMlU/hq720.jpg", viewers: "32k", category: "Battle Royale" },
    { streamer: "Asmongold", game: "World of Warcraft", img: "https://i.ytimg.com/vi/ljaOBYyZA0k/maxresdefault.jpg", viewers: "12k", category: "RPG" },
    { streamer: "HolyFather", game: "Call of Duty", img: "https://i.ytimg.com/vi/t5owd8lrYjQ/hq720.jpg", viewers: "13k", category: "FPS" },
    { streamer: "Kai Cenat", game: "Fortnite", img: "https://i.ytimg.com/vi/gam3CQiLw8g/hq720.jpg", viewers: "12k", category: "Battle Royale" },
    { streamer: "Chooks Tv", game: "Mobile Legends: Bang Bang", img: "https://i.ytimg.com/vi/q6wGaht7JPA/hqdefault.jpg", viewers: "12k", category: "MOBA" },
  ];

  const filteredStreams = streams.filter((s) => {
    const matchesCategory = selectedCategory === "All" || s.category === selectedCategory;
    const matchesSearch =
      s.streamer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.game.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <SafeAreaView style={styles.container}>
      <View style={{ flex: 1, flexDirection: "row" }}>
        {!isMobile && (
          <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
        )}

        {/* Main content */}
        <ScrollView style={styles.main}>
          {/* ✅ Go Live button at top-right */}
          <View style={styles.headerRow}>
            <View style={{ flex: 1 }} />
            <TouchableOpacity
              style={styles.goLiveBtn}
              onPress={() => router.push("/golive")}
            >
              <Ionicons name="radio-outline" size={18} color="#fff" />
              <Text style={styles.goLiveText}>Go Live</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.searchContainer}>
            <Ionicons name="search" size={18} color="#aaa" />
            <TextInput
              placeholder="Search streamers or games..."
              placeholderTextColor="#777"
              value={searchQuery}
              onChangeText={setSearchQuery}
              style={styles.searchInput}
            />
          </View>

          {/* categories */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.categories}
          >
            {categories.map((c) => (
              <TouchableOpacity
                key={c.name}
                style={[
                  styles.categoryBtn,
                  selectedCategory === c.name && styles.categoryBtnActive,
                ]}
                onPress={() => setSelectedCategory(c.name)}
              >
                <Ionicons
                  name={c.icon}
                  size={16}
                  color={selectedCategory === c.name ? "#fff" : "#aaa"}
                  style={{ marginRight: 6 }}
                />
                <Text
                  style={[
                    styles.categoryText,
                    selectedCategory === c.name && styles.categoryTextActive,
                  ]}
                >
                  {c.name}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* Streams grid */}
          <View
            style={[
              styles.streamsGrid,
              !isMobile && styles.desktopGrid,
            ]}
          >
            {filteredStreams.length > 0 ? (
              filteredStreams.map((s, idx) => (
                <View key={idx} style={[styles.streamCard, !isMobile && styles.desktopCard]}>
                  <Image source={{ uri: s.img }} style={styles.streamImage} />
                  <View style={styles.streamOverlay}>
                    <Text style={styles.streamer}>{s.streamer}</Text>
                    <Text style={styles.streamGame}>{s.game}</Text>
                    <Text style={styles.viewers}>👀 {s.viewers}</Text>
                  </View>
                </View>
              ))
            ) : (
              <Text style={styles.noResults}>No streams found 😢</Text>
            )}
          </View>
        </ScrollView>
      </View>

      {/* existing bottom nav */}
      {isMobile && (
        <View style={styles.bottomNav}>
          {[
            { name: "Home", icon: "home", route: "/dashboard" },
            { name: "Games", icon: "game-controller", route: "/mygames" },
            { name: "Streams", icon: "videocam", route: "/streams" },
            { name: "Profile", icon: "person", route: "/profile" },
          ].map((tab) => (
            <TouchableOpacity
              key={tab.name}
              style={styles.navItem}
              onPress={() => {
                setActiveTab(tab.name);
                router.push(tab.route);
              }}
            >
              <Ionicons
                name={tab.icon}
                size={22}
                color={activeTab === tab.name ? "#e91e63" : "#aaa"}
              />
              <Text
                style={[
                  styles.navText,
                  activeTab === tab.name && { color: "#e91e63" },
                ]}
              >
                {tab.name}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#121212" },
  main: { flex: 1, paddingBottom: 70 },
  headerRow: {
    flexDirection: "row",
    justifyContent: "flex-end",
    paddingHorizontal: 12,
    paddingTop: 10,
  },
  goLiveBtn: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#e91e63",
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
  },
  goLiveText: {
    color: "#fff",
    marginLeft: 6,
    fontWeight: "600",
  },

  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#1e1e1e",
    margin: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
  },
  searchInput: { marginLeft: 8, color: "#fff", flex: 1, fontSize: 14 },

  categories: { marginVertical: 12, paddingHorizontal: 10 },
  categoryBtn: {
    flexDirection: "row",
    alignItems: "center",
    minWidth: 100,
    justifyContent: "center",
    paddingVertical: 8,
    paddingHorizontal: 14,
    backgroundColor: "#1e1e1e",
    borderRadius: 20,
    marginRight: 8,
  },
  categoryBtnActive: { backgroundColor: "#e91e63" },
  categoryText: { color: "#aaa", fontSize: 14, fontWeight: "600" },
  categoryTextActive: { color: "#fff" },

  streamsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    paddingHorizontal: 10,
  },
  desktopGrid: { paddingHorizontal: 20, justifyContent: "flex-start" },
  streamCard: {
    width: "48%",
    height: 160,
    borderRadius: 10,
    overflow: "hidden",
    marginBottom: 12,
    backgroundColor: "#000",
  },
  desktopCard: {
    width: "30%",
    height: 150,
    marginBottom: 16,
    marginHorizontal: "1.3%",
  },
  streamImage: { width: "100%", height: "100%" },
  streamOverlay: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "rgba(0,0,0,0.6)",
    padding: 6,
  },
  streamer: { color: "#fff", fontWeight: "700", fontSize: 14 },
  streamGame: { color: "#aaa", fontSize: 12 },
  viewers: { color: "#ff4757", fontSize: 12, marginTop: 2 },
  noResults: {
    color: "#aaa",
    fontSize: 14,
    textAlign: "center",
    width: "100%",
    marginTop: 30,
  },

  bottomNav: {
    flexDirection: "row",
    justifyContent: "space-around",
    backgroundColor: "#1E1E1E",
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: "#222",
  },
  navItem: { alignItems: "center" },
  navText: { color: "#aaa", fontSize: 12, marginTop: 4 },
});
