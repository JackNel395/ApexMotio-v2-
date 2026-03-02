import React, { useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Dimensions,
  TextInput,
  SafeAreaView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

const { width: initialWidth } = Dimensions.get("window");

export default function GamesPage() {
  const router = useRouter();

  const [seeMore, setSeeMore] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [width, setWidth] = useState(initialWidth);
  const scrollRef = useRef(null);
  const carouselIndexRef = useRef(0);
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [favorites, setFavorites] = useState([]);
  const [activeTab, setActiveTab] = useState("Games");

  const isWide = width >= 800; // ✅ for sidebar

  useEffect(() => {
    const onChange = ({ window }) => setWidth(window.width);
    const sub = Dimensions.addEventListener?.("change", onChange) || null;
    return () => {
      if (sub && sub.remove) sub.remove();
      else Dimensions.removeEventListener?.("change", onChange);
    };
  }, []);

  const games = [
  { title: "Call of Duty: Warzone", img: "https://4kwallpapers.com/images/wallpapers/call-of-duty-2560x1440-14437.jpg", rating: "9.1", category: "MOBA" },
  { title: "Cyberpunk 2077", img: "https://4kwallpapers.com/images/wallpapers/cyberpunk-2077-2880x1800-13543.jpg", rating: "8.3", category: "Action" },
  { title: "Need For Speed", img: "https://4kwallpapers.com/images/wallpapers/need-for-speed-police-cars-racing-cars-2880x1800-2723.jpg", rating: "9.1", category: "Racing" },
  { title: "Spider-Man", img: "https://4kwallpapers.com/images/walls/thumbs_3t/22165.png", rating: "8.4", category: "Action" },
  { title: "Assassin’s Creed", img: "https://4kwallpapers.com/images/walls/thumbs_3t/21652.jpg", rating: "9.0", category: "Action" },
  { title: "The Witcher 3", img: "https://4kwallpapers.com/images/walls/thumbs_3t/21702.jpeg", rating: "9.5", category: "RPG" },
  { title: "Elden Ring", img: "https://4kwallpapers.com/images/wallpapers/elden-ring-3840x2160-22624.jpg", rating: "9.7", category: "RPG" },
  { title: "God of War", img: "https://4kwallpapers.com/images/wallpapers/god-of-war-video-game-3840x2160-13010.jpg", rating: "9.6", category: "Action" },
  { title: "Red Dead Redemption 2", img: "https://4kwallpapers.com/images/walls/thumbs_3t/15321.jpg", rating: "9.8", category: "Action" },
  { title: "Halo Infinite", img: "https://4kwallpapers.com/images/walls/thumbs_3t/17892.jpg", rating: "8.2", category: "FPS" },
  { title: "Valorant", img: "https://4kwallpapers.com/images/walls/thumbs_3t/19112.png", rating: "9.2", category: "FPS" },
  { title: "League of Legends", img: "https://4kwallpapers.com/images/wallpapers/league-of-legends-3840x2160-10564.jpg", rating: "9.0", category: "MOBA" },
  { title: "Dota 2", img: "https://4kwallpapers.com/images/wallpapers/muerta-dota-2-the-3840x2160-11226.png", rating: "9.1", category: "MOBA" },
  { title: "Resident Evil Village", img: "https://4kwallpapers.com/images/walls/thumbs_3t/8654.jpg", rating: "9.0", category: "Horror" },
  { title: "Horizon Forbidden West", img: "https://4kwallpapers.com/images/wallpapers/horizon-forbidden-west-3840x2160-21201.jpg", rating: "9.3", category: "Action" },
  { title: "Far Cry 6", img: "https://4kwallpapers.com/images/wallpapers/far-cry-6-3840x2160-19503.jpg", rating: "8.7", category: "FPS" },
  { title: "Ghost of Tsushima", img: "https://4kwallpapers.com/images/walls/thumbs_3t/12068.jpeg", rating: "9.4", category: "Action" },
  { title: "Battlefield 2042", img: "https://4kwallpapers.com/images/wallpapers/battlefield-2042-3840x2160-22597.jpg", rating: "8.5", category: "FPS" },
  { title: "Genshin Impact", img: "https://4kwallpapers.com/images/wallpapers/genshin-impact-aether-diluc-jean-paimon-venti-pc-games-3840x2160-5043.jpg", rating: "9.2", category: "RPG" },
  { title: "Roblox", img: "https://4kwallpapers.com/images/wallpapers/roblox-5k-online-3840x2160-20143.jpg", rating: "8.9", category: "Simulation" },
];

const trendingGames = [
  { title: "FIFA 24", img: "https://4kwallpapers.com/images/walls/thumbs_3t/5989.png", rating: "9.0", category: "Sports" },
  { title: "Forza Horizon 5", img: "https://4kwallpapers.com/images/walls/thumbs_3t/6925.jpg", rating: "9.2", category: "Racing" },
  { title: "Overwatch 2", img: "https://4kwallpapers.com/images/walls/thumbs_3t/18338.jpg", rating: "8.8", category: "FPS" },
  { title: "Monster Hunter Rise", img: "https://4kwallpapers.com/images/walls/thumbs_3t/19165.jpg", rating: "9.1", category: "RPG" },
  { title: "Fortnite", img: "https://4kwallpapers.com/images/walls/thumbs_3t/20136.jpg", rating: "8.5", category: "Battle Royale" },
  { title: "Minecraft", img: "https://4kwallpapers.com/images/walls/thumbs_3t/22862.jpeg", rating: "9.4", category: "Sandbox" },
  { title: "Valorant", img: "https://4kwallpapers.com/images/walls/thumbs_3t/19112.png", rating: "9.2", category: "FPS" },
  { title: "Apex Legends", img: "https://4kwallpapers.com/images/walls/thumbs_3t/23010.jpg", rating: "9.1", category: "Battle Royale" },
  { title: "PUBG: Battlegrounds", img: "https://4kwallpapers.com/images/walls/thumbs_3t/22515.jpg", rating: "8.7", category: "Battle Royale" },
  { title: "Among Us", img: "https://4kwallpapers.com/images/wallpapers/among-us-3840x2160-21532.jpg", rating: "8.4", category: "Party" },
  { title: "Call of Duty: Modern Warfare II", img: "https://4kwallpapers.com/images/wallpapers/call-of-duty-modern-warfare-2-3840x2160-23028.jpg", rating: "9.3", category: "FPS" },
  { title: "The Legend of Zelda: Tears of the Kingdom", img: "https://4kwallpapers.com/images/wallpapers/zelda-tears-of-the-kingdom-3840x2160-23615.jpg", rating: "9.6", category: "Adventure" },
  { title: "Genshin Impact", img: "https://4kwallpapers.com/images/wallpapers/genshin-impact-aether-diluc-jean-paimon-venti-pc-games-3840x2160-5043.jpg", rating: "9.2", category: "RPG" },
  { title: "Elden Ring", img: "https://4kwallpapers.com/images/wallpapers/elden-ring-3840x2160-22624.jpg", rating: "9.7", category: "RPG" },
  { title: "Hogwarts Legacy", img: "https://4kwallpapers.com/images/wallpapers/hogwarts-legacy-3840x2160-23192.jpg", rating: "9.1", category: "Adventure" },
  { title: "Cyberpunk 2077", img: "https://4kwallpapers.com/images/wallpapers/cyberpunk-2077-2880x1800-13543.jpg", rating: "8.3", category: "Action" },
  { title: "Roblox", img: "https://4kwallpapers.com/images/wallpapers/roblox-5k-online-3840x2160-20143.jpg", rating: "8.9", category: "Simulation" },
  { title: "Resident Evil Village", img: "https://4kwallpapers.com/images/walls/thumbs_3t/8654.jpg", rating: "9.0", category: "Horror" },
];


  const categories = ["All", "Action", "FPS", "MOBA", "Racing", "RPG", "Sports"];

  const filtered = games.filter((g) => {
    const matchesCategory =
      selectedCategory === "All" ? true : g.category === selectedCategory;
    const matchesSearch = g.title.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const featured = games.slice(0, 5);

  useEffect(() => {
    carouselIndexRef.current = carouselIndex;
  }, [carouselIndex]);

  useEffect(() => {
    const interval = setInterval(() => {
      if (!scrollRef.current || featured.length === 0) return;
      const next = (carouselIndexRef.current + 1) % featured.length;
      const x = next * width;
      scrollRef.current.scrollTo({ x, animated: true });
      setCarouselIndex(next);
      carouselIndexRef.current = next;
    }, 3000);
    return () => clearInterval(interval);
  }, [width, featured.length]);

  const onMomentumEnd = (e) => {
    const x = e.nativeEvent.contentOffset.x;
    const idx = Math.round(x / width);
    setCarouselIndex(idx);
    carouselIndexRef.current = idx;
  };

  const toggleFavorite = (title) => {
    setFavorites((prev) =>
      prev.includes(title) ? prev.filter((f) => f !== title) : [...prev, title]
    );
  };

  const navItems = [
    { name: "Home", icon: "home", route: "/dashboard" },
    { name: "Games", icon: "game-controller", route: "/mygames" },
    { name: "Streams", icon: "videocam", route: "/streams" },
    { name: "Profile", icon: "person", route: "/profile" },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={{ flex: 1, flexDirection: "row" }}>
        {/* Sidebar */}
        {isWide && (
          <View style={styles.sidebar}>
            <Text style={styles.sidebarTitle}>APEX MOTION</Text>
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
        )}

        <ScrollView style={{ flex: 1 }}>
          {/* Carousel */}
          <View style={{ height: 220 }}>
            <ScrollView
              horizontal
              pagingEnabled
              showsHorizontalScrollIndicator={false}
              ref={scrollRef}
              onMomentumScrollEnd={onMomentumEnd}
            >
              {featured.map((f, i) => (
                <View key={i} style={{ width, height: 220 }}>
                  <Image source={{ uri: f.img }} style={[styles.carouselImage, { width }]} />
                  <View style={styles.carouselOverlay}>
                    <Text style={styles.carouselTitle}>{f.title}</Text>
                    <Text style={styles.carouselRating}>⭐ {f.rating}</Text>
                  </View>
                </View>
              ))}
            </ScrollView>
          </View>

          {/* Search & Categories */}
          <View style={styles.controls}>
            <View style={styles.searchRow}>
              <Ionicons name="search" size={20} color="#888" />
              <TextInput
                placeholder="Search games..."
                value={search}
                onChangeText={setSearch}
                placeholderTextColor="#888"
                style={styles.searchInput}
              />
            </View>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoriesRow}>
              {categories.map((cat) => (
                <TouchableOpacity
                  key={cat}
                  style={[styles.categoryBtn, selectedCategory === cat && styles.categoryBtnActive]}
                  onPress={() => setSelectedCategory(cat)}
                >
                  <Text
                    style={[
                      styles.categoryText,
                      selectedCategory === cat && styles.categoryTextActive,
                    ]}
                  >
                    {cat}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>

          {/* All Games */}
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>All Games</Text>
            <TouchableOpacity onPress={() => setSeeMore(!seeMore)}>
              <Text style={styles.seeMoreText}>{seeMore ? "See Less" : "See More"}</Text>
            </TouchableOpacity>
          </View>

          {!seeMore ? (
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ paddingLeft: 15 }}>
              {filtered.slice(0, 8).map((g, idx) => (
                <View key={idx} style={styles.card}>
                  <Image source={{ uri: g.img }} style={styles.cardImage} />
                  <Text style={styles.cardTitle}>{g.title}</Text>
                  <Text style={styles.cardRating}>⭐ {g.rating}</Text>
                </View>
              ))}
            </ScrollView>
          ) : (
            <View style={styles.gridContainer}>
              {filtered.map((g, idx) => (
                <View key={idx} style={styles.cardGrid}>
                  <Image source={{ uri: g.img }} style={styles.cardImage} />
                  <Text style={styles.cardTitle}>{g.title}</Text>
                  <Text style={styles.cardRating}>⭐ {g.rating}</Text>
                  <TouchableOpacity
                    style={styles.favoriteBtn}
                    onPress={() => toggleFavorite(g.title)}
                  >
                    <Ionicons
                      name={favorites.includes(g.title) ? "heart" : "heart-outline"}
                      size={18}
                      color={favorites.includes(g.title) ? "#e91e63" : "#aaa"}
                    />
                  </TouchableOpacity>
                </View>
              ))}
            </View>
          )}

          {/* Trending */}
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Trending</Text>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ paddingLeft: 15 }}>
            {trendingGames.map((g, idx) => (
              <View key={idx} style={styles.card}>
                <Image source={{ uri: g.img }} style={styles.cardImage} />
                <Text style={styles.cardTitle}>{g.title}</Text>
                <Text style={styles.cardRating}>⭐ {g.rating}</Text>
              </View>
            ))}
          </ScrollView>

          {/* Favorites */}
          {favorites.length > 0 && (
            <>
              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>❤️ Favorites</Text>
              </View>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ paddingLeft: 15 }}>
                {favorites.map((fav, idx) => {
                  const game = games.find((g) => g.title === fav);
                  return (
                    <View key={idx} style={styles.card}>
                      <Image source={{ uri: game.img }} style={styles.cardImage} />
                      <Text style={styles.cardTitle}>{game.title}</Text>
                      <Text style={styles.cardRating}>⭐ {game.rating}</Text>
                    </View>
                  );
                })}
              </ScrollView>
            </>
          )}
        </ScrollView>
      </View>

      {/* Bottom Nav (mobile) */}
      {!isWide && (
        <View style={styles.bottomNav}>
          {navItems.map((tab) => (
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
              <Text style={[styles.navText, activeTab === tab.name && { color: "#e91e63" }]}>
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
  sidebarItemActive: { backgroundColor: "rgba(233,30,99,0.15)" },
  sidebarText: { color: "#ccc", fontSize: 16, marginLeft: 12 },
  carouselImage: { height: 220, resizeMode: "cover" },
  carouselOverlay: { position: "absolute", bottom: 14, left: 14 },
  carouselTitle: { color: "#fff", fontSize: 20, fontWeight: "700" },
  carouselRating: { color: "#ffcc00", marginTop: 4 },
  dots: { position: "absolute", bottom: 8, right: 14, flexDirection: "row" },
  dot: { width: 8, height: 8, borderRadius: 8, marginLeft: 6 },
  dotActive: { backgroundColor: "#fff" },
  dotInactive: { backgroundColor: "#555" },
  controls: { paddingHorizontal: 15, marginTop: 12 },
  searchRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#1f1f1f",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  searchInput: { marginLeft: 8, color: "#fff", flex: 1 },
  categoriesRow: { marginTop: 12, paddingBottom: 6 },
  categoryBtn: {
    backgroundColor: "#2c2c2e",
    paddingVertical: 6,
    paddingHorizontal: 14,
    marginRight: 10,
    borderRadius: 20,
  },
  categoryBtnActive: { backgroundColor: "#e91e63" },
  categoryText: { color: "#aaa" },
  categoryTextActive: { color: "#fff", fontWeight: "700" },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 15,
    marginTop: 14,
  },
  sectionTitle: { color: "#fff", fontSize: 18, fontWeight: "700" },
  seeMoreText: { color: "#e91e63", fontWeight: "600" },
  card: {
    width: 180,
    marginRight: 12,
    backgroundColor: "#1f1f1f",
    borderRadius: 10,
    padding: 10,
    marginTop: 10,
  },
  cardImage: { width: "100%", height: 90, borderRadius: 8, marginBottom: 8 },
  cardTitle: { color: "#fff", fontSize: 13, fontWeight: "700" },
  cardRating: { color: "#aaa", fontSize: 12, marginTop: 6 },
  gridContainer: {
    paddingHorizontal: 15,
    paddingBottom: 90,
    justifyContent: "space-between",
    flexDirection: "row",
    flexWrap: "wrap",
  },
  cardGrid: {
    width: "48%",
    backgroundColor: "#1f1f1f",
    borderRadius: 10,
    marginBottom: 12,
    padding: 10,
    position: "relative",
  },
  favoriteBtn: { position: "absolute", top: 10, right: 10 },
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
