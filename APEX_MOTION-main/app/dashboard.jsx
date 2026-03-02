import React, { useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Dimensions,
  SafeAreaView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

const { width: initialWidth } = Dimensions.get("window");

export default function Dashboard() {
  const router = useRouter();
  const [width, setWidth] = useState(initialWidth);
  const scrollRef = useRef(null);
  const carouselIndexRef = useRef(0);
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [activeTab, setActiveTab] = useState("Home");

  const isWide = width >= 800;

  const featured = [
    { title: "Cyberpunk 2077", img: "https://4kwallpapers.com/images/wallpapers/cyberpunk-2077-2880x1800-13543.jpg", rating: "8.3" },
    { title: "Elden Ring", img: "https://4kwallpapers.com/images/wallpapers/elden-ring-3840x2160-22624.jpg", rating: "9.7" },
    { title: "God of War", img: "https://4kwallpapers.com/images/wallpapers/god-of-war-video-game-3840x2160-13010.jpg", rating: "9.6" },
    { title: "Spider-Man", img: "https://4kwallpapers.com/images/walls/thumbs_3t/22165.png", rating: "8.4" },
  ];

  const recommended = [
    { title: "Valorant", img: "https://4kwallpapers.com/images/walls/thumbs_3t/19112.png", rating: "9.2" },
    { title: "The Witcher 3", img: "https://4kwallpapers.com/images/walls/thumbs_3t/21702.jpeg", rating: "9.5" },
    { title: "Red Dead Redemption 2", img: "https://4kwallpapers.com/images/walls/thumbs_3t/15321.jpg", rating: "9.8" },   
    { title: "Assassin’s Creed", img: "https://4kwallpapers.com/images/walls/thumbs_3t/21652.jpg", rating: "9.0" },
  ];

  const streams = [
    { streamer: "Shroud", game: "Valorant", img: "https://i.ytimg.com/vi/XP2MS-_wuEA/hq720.jpg", viewers: "25k" },
    { streamer: "Pokimane", game: "League of Legends", img: "https://static-cdn.jtvnw.net/twitch-clips-thumbnails-prod/TenderAbrasiveMacaroniMikeHogu-YGgMyglORyAWiubY/e7f605a8-c931-4720-a9a5-57abdfce3c13/preview.jpg", viewers: "18k" },
    { streamer: "Ninja", game: "Fortnite", img: "https://i.ytimg.com/vi/DDIT6oJSMlU/hq720.jpg", viewers: "32k" },
  ];

  const upcoming = [
    { title: "GTA VI", img: "https://4kwallpapers.com/images/walls/thumbs_3t/22311.jpg", release: "2025" },
    { title: "Starfield DLC", img: "https://4kwallpapers.com/images/walls/thumbs_3t/12739.jpg", release: "2025" },
    { title: "The Last of Us Part II", img: "https://4kwallpapers.com/images/wallpapers/the-last-of-us-part-3840x2160-13727.jpg", release: "2026" },
  ];

  useEffect(() => {
    const onChange = ({ window }) => setWidth(window.width);
    const sub = Dimensions.addEventListener?.("change", onChange) || null;
    return () => {
      if (sub && typeof sub.remove === "function") sub.remove();
      else Dimensions.removeEventListener?.("change", onChange);
    };
  }, []);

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

  const navItems = [
    { name: "Home", icon: "home", route: "/dashboard" },
    { name: "Games", icon: "game-controller", route: "/mygames" },
    { name: "Streams", icon: "videocam", route: "/streams" },
    { name: "Profile", icon: "person", route: "/profile" },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={{ flexDirection: "row", flex: 1 }}>
        {/* ==== Desktop Sidebar ==== */}
        {isWide && (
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
        )}

        {/* ==== Main Content ==== */}
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.pageContent}
          style={{ flex: 1 }}
        >
          <View style={[styles.sectionWrapper, styles.carouselContainer]}>
            <View style={{ height: isWide ? 300 : 220, width: "100%" }}>
              <ScrollView
                horizontal
                pagingEnabled
                showsHorizontalScrollIndicator={false}
                ref={scrollRef}
                onMomentumScrollEnd={onMomentumEnd}
              >
                {featured.map((f, i) => (
                  <View key={i} style={{ width, height: isWide ? 300 : 220 }}>
                    <Image
                      source={{ uri: f.img }}
                      style={[styles.carouselImage, { width }]}
                    />
                    <View style={styles.carouselOverlay}>
                      <Text style={styles.carouselTitle}>{f.title}</Text>
                      <Text style={styles.carouselRating}>⭐ {f.rating}</Text>
                    </View>
                  </View>
                ))}
              </ScrollView>
              <View style={styles.dots}>
                {featured.map((_, i) => (
                  <View
                    key={i}
                    style={[
                      styles.dot,
                      i === carouselIndex ? styles.dotActive : styles.dotInactive,
                    ]}
                  />
                ))}
              </View>
            </View>
          </View>

          {/* Recommended */}
          <View style={styles.sectionWrapper}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Recommended For You</Text>
              <TouchableOpacity onPress={() => router.push("/games")}>
                <Text style={styles.seeMoreText}>See All</Text>
              </TouchableOpacity>
            </View>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ paddingLeft: 15 }}>
              {recommended.map((g, idx) => (
                <View key={idx} style={[styles.card, { width: isWide ? 180 : 140 }]}>
                  <Image
                    source={{ uri: g.img }}
                    style={[styles.cardImage, { height: isWide ? 120 : 90 }]}
                  />
                  <Text style={styles.cardTitle}>{g.title}</Text>
                  <Text style={styles.cardRating}>⭐ {g.rating}</Text>
                </View>
              ))}
            </ScrollView>
          </View>

          {/* Live Streams */}
          <View style={styles.sectionWrapper}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Live Streams</Text>
              <TouchableOpacity onPress={() => router.push("/streams")}>
                <Text style={styles.seeMoreText}>See All</Text>
              </TouchableOpacity>
            </View>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              style={{ paddingLeft: 15, marginTop: 10 }}
            >
              {streams.map((s, idx) => (
                <View
                  key={idx}
                  style={[
                    styles.streamCard,
                    { width: isWide ? 280 : 220, height: isWide ? 160 : 130 },
                  ]}
                >
                  <Image source={{ uri: s.img }} style={styles.streamImage} />
                  <View style={styles.streamOverlay}>
                    <Text style={styles.streamer}>{s.streamer}</Text>
                    <Text style={styles.streamGame}>{s.game}</Text>
                    <Text style={styles.viewers}>👀 {s.viewers}</Text>
                  </View>
                </View>
              ))}
            </ScrollView>
          </View>

          {/* Upcoming */}
          <View style={styles.sectionWrapper}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Upcoming Releases</Text>
              <TouchableOpacity onPress={() => router.push("/upcoming")}>
                <Text style={styles.seeMoreText}>See All</Text>
              </TouchableOpacity>
            </View>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ paddingLeft: 15 }}>
              {upcoming.map((u, idx) => (
                <View key={idx} style={[styles.card, { width: isWide ? 180 : 140 }]}>
                  <Image
                    source={{ uri: u.img }}
                    style={[styles.cardImage, { height: isWide ? 120 : 90 }]}
                  />
                  <Text style={styles.cardTitle}>{u.title}</Text>
                  <Text style={styles.cardRating}>📅 {u.release}</Text>
                </View>
              ))}
            </ScrollView>
          </View>
        </ScrollView>
      </View>

      {/* ==== Bottom nav for mobile only ==== */}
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
  pageContent: { alignItems: "center", paddingBottom: 80 },
  sectionWrapper: { width: "100%", maxWidth: 1200, alignSelf: "center" },
  carouselContainer: { marginTop: 0 },
  carouselImage: { height: "100%", resizeMode: "cover", borderRadius: 12 },
  carouselOverlay: { position: "absolute", bottom: 14, left: 14 },
  carouselTitle: { color: "#fff", fontSize: 20, fontWeight: "700" },
  carouselRating: { color: "#ffcc00", marginTop: 4 },
  dots: { position: "absolute", bottom: 8, right: 14, flexDirection: "row" },
  dot: { width: 8, height: 8, borderRadius: 8, marginLeft: 6 },
  dotActive: { backgroundColor: "#fff" },
  dotInactive: { backgroundColor: "#555" },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 15,
    marginTop: 18,
  },
  sectionTitle: { color: "#fff", fontSize: 18, fontWeight: "700", marginBottom: 10 },
  seeMoreText: { color: "#e91e63", fontWeight: "600" },
  card: {
    marginRight: 16,
    backgroundColor: "#1f1f1f",
    borderRadius: 10,
    padding: 10,
    marginTop: 10,
  },
  cardImage: { width: "100%", borderRadius: 8, marginBottom: 8 },
  cardTitle: { color: "#fff", fontSize: 13, fontWeight: "700" },
  cardRating: { color: "#aaa", fontSize: 12, marginTop: 6 },
  streamCard: {
    marginRight: 16,
    borderRadius: 10,
    overflow: "hidden",
    backgroundColor: "#000",
  },
  streamImage: { width: "100%", height: "100%" },
  streamOverlay: {
    position: "absolute",
    bottom: 8,
    left: 8,
    backgroundColor: "rgba(0,0,0,0.6)",
    padding: 6,
    borderRadius: 6,
  },
  streamer: { color: "#fff", fontWeight: "700", fontSize: 14 },
  streamGame: { color: "#aaa", fontSize: 12 },
  viewers: { color: "#ff4757", fontSize: 12, marginTop: 2 },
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

  /* ===== Desktop Sidebar ===== */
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
