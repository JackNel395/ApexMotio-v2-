// Profile.jsx
import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  Image,
  TouchableOpacity,
  Alert,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { getAuth, signOut } from "firebase/auth";
import { getFirestore, doc, getDoc } from "firebase/firestore";
import { app } from "../firebaseConfig"; // ✅ ensure firebaseConfig is set up

const auth = getAuth(app);
const db = getFirestore(app);

export default function Profile() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("Profile");
  const [userData, setUserData] = useState(null);

  // 🔹 Fetch user data from Firestore
  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const user = auth.currentUser;
        if (user) {
          const docRef = doc(db, "users", user.uid);
          const docSnap = await getDoc(docRef);

          if (docSnap.exists()) {
            setUserData(docSnap.data());
          } else {
            // fallback: at least show email from Auth
            setUserData({
              firstname: user.firstName,
              lastname: user.lastName,
              email: user.email,
            });
          }
        }
      } catch (error) {
        console.log("Error fetching user data:", error);
      }
    };

    fetchUserData();
  }, []);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      Alert.alert("Success", "You have been logged out.");
      router.push("/login"); // ✅ redirect to login page
    } catch (error) {
      Alert.alert("Error", error.message);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Profile Header */}
        <View style={styles.profileHeader}>
          <Image
            source={{
              uri:
                userData?.avatar ||
                "https://cdn-icons-png.flaticon.com/512/149/149071.png", // fallback avatar
            }}
            style={styles.avatar}
          />
          <Text style={styles.name}>
            {userData ? `${userData.firstName} ${userData.lastName}` : "Loading..."}
          </Text>
          <Text style={styles.email}>
            {userData ? userData.email : "Loading email..."}
          </Text>
        </View>

        {/* Quick Stats */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Quick Stats</Text>
        </View>
        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Ionicons name="game-controller" size={22} color="#e91e63" />
            <Text style={styles.statNumber}>120</Text>
            <Text style={styles.statLabel}>Games Played</Text>
          </View>
          <View style={styles.statCard}>
            <Ionicons name="trophy" size={22} color="#ffcc00" />
            <Text style={styles.statNumber}>45</Text>
            <Text style={styles.statLabel}>Wins</Text>
          </View>
        </View>

        {/* Settings Section */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>⚙️ Settings</Text>
        </View>
        <TouchableOpacity style={styles.settingItem}>
          <Ionicons name="person-circle" size={22} color="#aaa" />
          <Text style={styles.settingText}>Account Settings</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.settingItem}>
          <Ionicons name="notifications" size={22} color="#aaa" />
          <Text style={styles.settingText}>Notifications</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.settingItem}>
          <Ionicons name="lock-closed" size={22} color="#aaa" />
          <Text style={styles.settingText}>Privacy & Security</Text>
        </TouchableOpacity>

        {/* Logout Button */}
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Ionicons name="log-out-outline" size={20} color="#fff" />
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Bottom Navigation Bar */}
      <View style={styles.bottomNav}>
        {[
          { name: "Home", icon: "home", route: "/dashboard" },
          { name: "Games", icon: "game-controller", route: "/mygames" },
          { name: "Streams", icon: "videocam", route: "/streams" },
          { name: "Profile", icon: "person", route: "/profile" },
        ].map((tab) => (
<TouchableOpacity
  style={styles.settingItem}
  onPress={() => router.push("/accountsetting")}
>
  <Ionicons name="person-circle" size={22} color="#aaa" />
  <Text style={styles.settingText}>Account Settings</Text>
</TouchableOpacity>

        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#121212" },

  // Profile header
  profileHeader: {
    alignItems: "center",
    marginTop: 20,
    marginBottom: 20,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 10,
  },
  name: { color: "#fff", fontSize: 20, fontWeight: "700" },
  email: { color: "#aaa", fontSize: 14 },

  // Section headers
  sectionHeader: {
    paddingHorizontal: 15,
    marginTop: 18,
    marginBottom: 8,
  },
  sectionTitle: { color: "#fff", fontSize: 18, fontWeight: "700" },

  // Stats
  statsRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 12,
  },
  statCard: {
    backgroundColor: "#1f1f1f",
    width: "44%",
    paddingVertical: 18,
    borderRadius: 12,
    alignItems: "center",
  },
  statNumber: { color: "#fff", fontSize: 18, fontWeight: "700", marginTop: 4 },
  statLabel: { color: "#aaa", marginTop: 4, fontSize: 13 },

  // Settings
  settingItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#222",
  },
  settingText: { color: "#fff", fontSize: 15, marginLeft: 10 },

  // Logout button
  logoutButton: {
    backgroundColor: "#e91e63",
    margin: 20,
    paddingVertical: 14,
    borderRadius: 10,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  logoutText: { color: "#fff", fontSize: 16, fontWeight: "700", marginLeft: 8 },

  // Bottom nav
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
