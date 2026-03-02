import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from "react-native";

export default function GoLive() {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [loading, setLoading] = useState(false);

  const startStream = async () => {
    if (!title.trim() || !category.trim()) {
      Alert.alert("Missing Info", "Please enter both a title and category.");
      return;
    }

    setLoading(true);
    try {
      // TODO: integrate Agora/LiveKit SDK here
      // Example placeholder: simulate a backend call
      await new Promise((resolve) => setTimeout(resolve, 1500));

      Alert.alert(
        "Stream Started",
        `Title: ${title}\nCategory: ${category}`,
        [{ text: "OK" }]
      );

      // Reset fields after successful start
      setTitle("");
      setCategory("");
    } catch (err) {
      console.error(err);
      Alert.alert("Error", "Could not start the stream. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Start Your Stream</Text>

      <TextInput
        placeholder="Stream title"
        placeholderTextColor="#888"
        value={title}
        onChangeText={setTitle}
        style={styles.input}
      />

      <TextInput
        placeholder="Category / Game"
        placeholderTextColor="#888"
        value={category}
        onChangeText={setCategory}
        style={styles.input}
      />

      <TouchableOpacity
        style={[styles.startBtn, loading && styles.startBtnDisabled]}
        onPress={startStream}
        disabled={loading}
      >
        <Text style={styles.startText}>
          {loading ? "Starting..." : "Go Live"}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#121212", padding: 20 },
  header: { color: "#fff", fontSize: 24, marginBottom: 20, fontWeight: "600" },
  input: {
    backgroundColor: "#1e1e1e",
    color: "#fff",
    marginBottom: 16,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 8,
    fontSize: 16,
  },
  startBtn: {
    backgroundColor: "#e91e63",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
  },
  startBtnDisabled: {
    opacity: 0.6,
  },
  startText: { color: "#fff", fontWeight: "600", fontSize: 16 },
});
