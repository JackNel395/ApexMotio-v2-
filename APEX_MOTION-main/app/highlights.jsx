// app/highlights.jsx
import React, { useRef, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  FlatList,
  TouchableOpacity,
} from "react-native";
import { Video } from "expo-av";
import { Ionicons } from "@expo/vector-icons";

const { height, width } = Dimensions.get("window");

// ✅ Fake API data (replace with real API later)
const highlightsAPI = [
  {
    id: "1",
    title: "Epic Cyberpunk Scene",
    videoUrl:
      "https://www.w3schools.com/html/mov_bbb.mp4", // demo mp4
  },
  {
    id: "2",
    title: "Insane Assassin’s Creed Parkour",
    videoUrl:
      "https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_1mb.mp4",
  },
  {
    id: "3",
    title: "Spider-Man Swing Showcase",
    videoUrl:
      "https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_10mb.mp4",
  },
];

export default function Highlights() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const videoRefs = useRef([]);

  const onViewRef = useRef(({ viewableItems }) => {
    if (viewableItems.length > 0) {
      const index = viewableItems[0].index;
      setCurrentIndex(index);
      videoRefs.current.forEach((v, i) => {
        if (v) {
          if (i === index) v.playAsync();
          else v.pauseAsync();
        }
      });
    }
  }).current;

  const viewConfigRef = useRef({ viewAreaCoveragePercentThreshold: 80 });

  const renderItem = ({ item, index }) => (
    <View style={styles.page}>
      <Video
        ref={(ref) => (videoRefs.current[index] = ref)}
        source={{ uri: item.videoUrl }}
        style={styles.video}
        resizeMode="cover"
        isLooping
        shouldPlay={index === currentIndex}
      />
      <View style={styles.overlay}>
        <Text style={styles.title}>{item.title}</Text>
        <View style={styles.actions}>
          <TouchableOpacity>
            <Ionicons name="heart-outline" size={28} color="#fff" />
          </TouchableOpacity>
          <TouchableOpacity>
            <Ionicons name="chatbubble-outline" size={28} color="#fff" />
          </TouchableOpacity>
          <TouchableOpacity>
            <Ionicons name="share-outline" size={28} color="#fff" />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  return (
    <FlatList
      data={highlightsAPI}
      keyExtractor={(item) => item.id}
      renderItem={renderItem}
      pagingEnabled
      showsVerticalScrollIndicator={false}
      onViewableItemsChanged={onViewRef}
      viewabilityConfig={viewConfigRef.current}
    />
  );
}

const styles = StyleSheet.create({
  page: {
    width,
    height,
    backgroundColor: "#000",
  },
  video: {
    width: "100%",
    height: "100%",
    position: "absolute",
    top: 0,
    left: 0,
  },
  overlay: {
    position: "absolute",
    bottom: 80,
    left: 20,
    right: 20,
  },
  title: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
  },
  actions: {
    position: "absolute",
    right: 10,
    bottom: 0,
    alignItems: "center",
  },
});
