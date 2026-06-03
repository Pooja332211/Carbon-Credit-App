import React from "react";
import { useRouter } from "expo-router";

import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import {
  Ionicons,
} from "@expo/vector-icons";

import {
  LinearGradient,
} from "expo-linear-gradient";

export default function Profile() {
  const router = useRouter();

  return (

    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
    >

      {/* HEADER */}

      <LinearGradient
        colors={[
          "#052e2e",
          "#065f46",
        ]}
        style={styles.header}
      >

        <Image
          source={{
            uri:
              "https://randomuser.me/api/portraits/men/32.jpg",
          }}
          style={styles.avatar}
        />

        <Text style={styles.name}>
          Rajesh Kumar
        </Text>

        <Text style={styles.role}>
          Regenerative Farmer
        </Text>

      </LinearGradient>

      {/* FARM SUMMARY */}

      <View style={styles.summaryCard}>

        <Text style={styles.sectionTitle}>
          Farm Sustainability Summary
        </Text>

        <View style={styles.statsRow}>

          {/* CARBON */}

          <View style={styles.statBox}>

            <Ionicons
              name="leaf"
              size={24}
              color="#22c55e"
            />

            <Text style={styles.statValue}>
              72
            </Text>

            <Text style={styles.statLabel}>
              Carbon Credits
            </Text>

          </View>

          {/* ESG */}

          <View style={styles.statBox}>

            <Ionicons
              name="earth"
              size={24}
              color="#0ea5e9"
            />

            <Text style={styles.statValue}>
              91
            </Text>

            <Text style={styles.statLabel}>
              ESG Score
            </Text>

          </View>

        </View>

      </View>

      {/* FARM DETAILS */}

      <View style={styles.card}>

        <Text style={styles.cardTitle}>
          Farm Details
        </Text>

        <View style={styles.detailRow}>

          <Text style={styles.label}>
            Farm Size
          </Text>

          <Text style={styles.value}>
            12 Acres
          </Text>

        </View>

        <View style={styles.detailRow}>

          <Text style={styles.label}>
            Crop Type
          </Text>

          <Text style={styles.value}>
            Rice
          </Text>

        </View>

        <View style={styles.detailRow}>

          <Text style={styles.label}>
            Irrigation
          </Text>

          <Text style={styles.value}>
            Drip Irrigation
          </Text>

        </View>

        <View style={styles.detailRow}>

          <Text style={styles.label}>
            Organic Farming
          </Text>

          <Text style={styles.value}>
            Enabled
          </Text>

        </View>

      </View>

      {/* AI STATUS */}

      <View style={styles.aiCard}>

        <View style={styles.aiTop}>

          <Ionicons
            name="sparkles"
            size={24}
            color="#fff"
          />

          <Text style={styles.aiTitle}>
            AI Sustainability Status
          </Text>

        </View>

        <Text style={styles.aiText}>
          Your farm demonstrates healthy NDVI vegetation,
          strong regenerative farming practices and improved
          carbon sequestration performance.
        </Text>

      </View>

      {/* ACTIONS */}

      <View style={styles.card}>

        <Text style={styles.cardTitle}>
          Quick Actions
        </Text>

        {/* REPORTS */}

        <TouchableOpacity style={styles.actionBtn} onPress={() => router.push("/carbon/impact")}>

          <Ionicons
            name="document-text"
            size={22}
            color="#16a34a"
          />

          <Text style={styles.actionText}>
            Download Sustainability Reports
          </Text>

        </TouchableOpacity>

        {/* MARKETPLACE */}

        <TouchableOpacity style={styles.actionBtn} onPress={() => router.push("/(tabs)/marketplace")}>

          <Ionicons
            name="cart"
            size={22}
            color="#0ea5e9"
          />

          <Text style={styles.actionText}>
            Open Carbon Marketplace
          </Text>

        </TouchableOpacity>

        {/* SATELLITE */}

        <TouchableOpacity style={styles.actionBtn} onPress={() => router.push("/maps/satellite-intelligence")}>

          <Ionicons
            name="earth"
            size={22}
            color="#f59e0b"
          />

          <Text style={styles.actionText}>
            Satellite Intelligence
          </Text>

        </TouchableOpacity>

      </View>

      {/* SETTINGS */}

      <View style={styles.card}>

        <Text style={styles.cardTitle}>
          Platform Settings
        </Text>

        <TouchableOpacity style={styles.settingRow}>

          <Ionicons
            name="notifications"
            size={22}
            color="#64748b"
          />

          <Text style={styles.settingText}>
            Notifications
          </Text>

        </TouchableOpacity>

        <TouchableOpacity style={styles.settingRow}>

          <Ionicons
            name="shield-checkmark"
            size={22}
            color="#64748b"
          />

          <Text style={styles.settingText}>
            Privacy & Security
          </Text>

        </TouchableOpacity>

        <TouchableOpacity style={styles.settingRow} onPress={() => router.replace("/auth/login")}>

          <Ionicons
            name="log-out"
            size={22}
            color="#ef4444"
          />

          <Text style={[
            styles.settingText,
            {
              color: "#ef4444",
            },
          ]}>
            Logout
          </Text>

        </TouchableOpacity>

      </View>

      <View style={{
        height: 140,
      }} />

    </ScrollView>
  );
}

const styles = StyleSheet.create({

  container: {

    flex: 1,

    backgroundColor: "#f0fdf4",
  },

  header: {

    paddingTop: 70,

    paddingBottom: 40,

    alignItems: "center",

    borderBottomLeftRadius: 36,

    borderBottomRightRadius: 36,
  },

  avatar: {

    width: 110,

    height: 110,

    borderRadius: 55,

    borderWidth: 4,

    borderColor: "#fff",
  },

  name: {

    marginTop: 18,

    fontSize: 28,

    fontWeight: "900",

    color: "#fff",
  },

  role: {

    marginTop: 8,

    color:
      "rgba(255,255,255,0.82)",

    fontSize: 15,
  },

  summaryCard: {

    marginHorizontal: 20,

    marginTop: -30,

    backgroundColor: "#fff",

    borderRadius: 30,

    padding: 24,

    shadowColor: "#000",

    shadowOpacity: 0.05,

    shadowRadius: 12,

    elevation: 4,
  },

  sectionTitle: {

    fontSize: 22,

    fontWeight: "900",

    color: "#052e2e",

    marginBottom: 20,
  },

  statsRow: {

    flexDirection: "row",

    justifyContent: "space-between",
  },

  statBox: {

    width: "48%",

    backgroundColor: "#f8fafc",

    borderRadius: 22,

    padding: 22,

    alignItems: "center",
  },

  statValue: {

    marginTop: 12,

    fontSize: 28,

    fontWeight: "900",

    color: "#052e2e",
  },

  statLabel: {

    marginTop: 8,

    color: "#64748b",
  },

  card: {

    marginHorizontal: 20,

    marginTop: 26,

    backgroundColor: "#fff",

    borderRadius: 30,

    padding: 24,

    shadowColor: "#000",

    shadowOpacity: 0.05,

    shadowRadius: 12,

    elevation: 4,
  },

  cardTitle: {

    fontSize: 22,

    fontWeight: "900",

    color: "#052e2e",

    marginBottom: 22,
  },

  detailRow: {

    flexDirection: "row",

    justifyContent: "space-between",

    marginBottom: 18,
  },

  label: {

    color: "#64748b",

    fontSize: 15,
  },

  value: {

    color: "#052e2e",

    fontWeight: "800",

    fontSize: 15,
  },

  aiCard: {

    marginHorizontal: 20,

    marginTop: 26,

    backgroundColor: "#065f46",

    borderRadius: 30,

    padding: 26,
  },

  aiTop: {

    flexDirection: "row",

    alignItems: "center",
  },

  aiTitle: {

    color: "#fff",

    fontSize: 20,

    fontWeight: "900",

    marginLeft: 12,
  },

  aiText: {

    marginTop: 18,

    color:
      "rgba(255,255,255,0.82)",

    lineHeight: 24,

    fontSize: 15,
  },

  actionBtn: {

    flexDirection: "row",

    alignItems: "center",

    paddingVertical: 18,

    borderBottomWidth: 1,

    borderBottomColor: "#f1f5f9",
  },

  actionText: {

    marginLeft: 14,

    fontSize: 15,

    color: "#052e2e",

    fontWeight: "700",
  },

  settingRow: {

    flexDirection: "row",

    alignItems: "center",

    paddingVertical: 18,
  },

  settingText: {

    marginLeft: 14,

    fontSize: 15,

    color: "#052e2e",

    fontWeight: "700",
  },
});