import React from "react";

import {
  ImageBackground,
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

export default function SatelliteIntelligence() {

  return (

    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
    >

      {/* HERO */}

      <ImageBackground
        source={{
          uri:
            "https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?w=1200&q=80",
        }}
        style={styles.hero}
      >

        <LinearGradient
          colors={[
            "rgba(0,0,0,0.3)",
            "rgba(0,0,0,0.88)",
          ]}
          style={styles.overlay}
        >

          <Text style={styles.brand}>
            SATELLITE INTELLIGENCE
          </Text>

          <Text style={styles.title}>
            NDVI Climate Monitoring
          </Text>

          <Text style={styles.subtitle}>
            AI-powered vegetation analysis and sustainability intelligence.
          </Text>

        </LinearGradient>

      </ImageBackground>

      {/* LIVE STATUS */}

      <View style={styles.statusCard}>

        <View style={styles.statusTop}>

          <View style={styles.liveDot} />

          <Text style={styles.liveText}>
            LIVE SATELLITE ANALYSIS ACTIVE
          </Text>

        </View>

        <Text style={styles.mainValue}>
          Healthy Vegetation
        </Text>

        <Text style={styles.mainSub}>
          NDVI score indicates strong crop health and carbon sequestration potential.
        </Text>

      </View>

      {/* STATS */}

      <View style={styles.grid}>

        {/* NDVI */}

        <View style={styles.smallCard}>

          <Ionicons
            name="leaf"
            size={28}
            color="#22c55e"
          />

          <Text style={styles.smallValue}>
            0.82
          </Text>

          <Text style={styles.smallLabel}>
            NDVI Score
          </Text>

        </View>

        {/* RISK */}

        <View style={styles.smallCard}>

          <Ionicons
            name="shield-checkmark"
            size={28}
            color="#0ea5e9"
          />

          <Text style={styles.smallValue}>
            Low
          </Text>

          <Text style={styles.smallLabel}>
            Climate Risk
          </Text>

        </View>

      </View>

      {/* SATELLITE IMAGE */}

      <View style={styles.section}>

        <Text style={styles.sectionTitle}>
          Live Vegetation Intelligence
        </Text>

        <ImageBackground
          source={{
            uri:
              "https://images.unsplash.com/photo-1473773508845-188df298d2d1?w=1200&q=80",
          }}
          style={styles.image}
          imageStyle={{
            borderRadius: 28,
          }}
        >

          <LinearGradient
            colors={[
              "transparent",
              "rgba(0,0,0,0.82)",
            ]}
            style={styles.imageOverlay}
          >

            <Text style={styles.imageTitle}>
              AI NDVI Analysis Running
            </Text>

            <Text style={styles.imageSub}>
              Monitoring vegetation health and sustainability trends
            </Text>

          </LinearGradient>

        </ImageBackground>

      </View>

      {/* AI INSIGHTS */}

      <View style={styles.aiCard}>

        <View style={styles.aiTop}>

          <Ionicons
            name="sparkles"
            size={24}
            color="#fff"
          />

          <Text style={styles.aiTitle}>
            AI Satellite Insights
          </Text>

        </View>

        <Text style={styles.aiText}>
          Satellite intelligence indicates improved vegetation density,
          healthy regenerative farming conditions and strong carbon
          retention opportunities across the monitored region.
        </Text>

      </View>

      {/* MONITORING */}

      <View style={styles.section}>

        <Text style={styles.sectionTitle}>
          Sustainability Monitoring
        </Text>

        {/* ITEM */}

        <View style={styles.monitorCard}>

          <View style={styles.monitorLeft}>

            <Ionicons
              name="water"
              size={24}
              color="#0ea5e9"
            />

            <View style={{
              marginLeft: 14,
            }}>

              <Text style={styles.monitorTitle}>
                Water Retention
              </Text>

              <Text style={styles.monitorSub}>
                Stable irrigation efficiency detected
              </Text>

            </View>

          </View>

          <Text style={styles.monitorStatus}>
            GOOD
          </Text>

        </View>

        {/* ITEM */}

        <View style={styles.monitorCard}>

          <View style={styles.monitorLeft}>

            <Ionicons
              name="leaf"
              size={24}
              color="#22c55e"
            />

            <View style={{
              marginLeft: 14,
            }}>

              <Text style={styles.monitorTitle}>
                Crop Health
              </Text>

              <Text style={styles.monitorSub}>
                Strong vegetation growth observed
              </Text>

            </View>

          </View>

          <Text style={styles.monitorStatus}>
            HIGH
          </Text>

        </View>

        {/* ITEM */}

        <View style={styles.monitorCard}>

          <View style={styles.monitorLeft}>

            <Ionicons
              name="earth"
              size={24}
              color="#f59e0b"
            />

            <View style={{
              marginLeft: 14,
            }}>

              <Text style={styles.monitorTitle}>
                Carbon Potential
              </Text>

              <Text style={styles.monitorSub}>
                Positive sequestration trends detected
              </Text>

            </View>

          </View>

          <Text style={styles.monitorStatus}>
            ACTIVE
          </Text>

        </View>

      </View>

      {/* BUTTON */}

      <TouchableOpacity
        style={styles.button}
      >

        <Text style={styles.buttonText}>
          Generate Satellite Report
        </Text>

      </TouchableOpacity>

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

  hero: {

    height: 300,
  },

  overlay: {

    flex: 1,

    justifyContent: "flex-end",

    paddingHorizontal: 22,

    paddingBottom: 34,
  },

  brand: {

    color: "#bbf7d0",

    fontWeight: "800",

    letterSpacing: 3,

    marginBottom: 12,
  },

  title: {

    color: "#fff",

    fontSize: 34,

    fontWeight: "900",

    lineHeight: 42,
  },

  subtitle: {

    marginTop: 14,

    color:
      "rgba(255,255,255,0.82)",

    lineHeight: 24,

    fontSize: 15,
  },

  statusCard: {

    marginHorizontal: 20,

    marginTop: -36,

    backgroundColor: "#fff",

    borderRadius: 30,

    padding: 28,

    shadowColor: "#000",

    shadowOpacity: 0.05,

    shadowRadius: 12,

    elevation: 4,
  },

  statusTop: {

    flexDirection: "row",

    alignItems: "center",
  },

  liveDot: {

    width: 12,

    height: 12,

    borderRadius: 6,

    backgroundColor: "#22c55e",

    marginRight: 10,
  },

  liveText: {

    color: "#16a34a",

    fontWeight: "800",

    fontSize: 12,
  },

  mainValue: {

    marginTop: 18,

    fontSize: 32,

    fontWeight: "900",

    color: "#052e2e",
  },

  mainSub: {

    marginTop: 14,

    color: "#64748b",

    lineHeight: 24,
  },

  grid: {

    flexDirection: "row",

    justifyContent: "space-between",

    paddingHorizontal: 20,

    marginTop: 26,
  },

  smallCard: {

    width: "48%",

    backgroundColor: "#fff",

    borderRadius: 26,

    padding: 24,

    alignItems: "center",

    shadowColor: "#000",

    shadowOpacity: 0.05,

    shadowRadius: 12,

    elevation: 4,
  },

  smallValue: {

    marginTop: 12,

    fontSize: 28,

    fontWeight: "900",

    color: "#052e2e",
  },

  smallLabel: {

    marginTop: 8,

    color: "#64748b",
  },

  section: {

    marginTop: 34,

    paddingHorizontal: 20,
  },

  sectionTitle: {

    fontSize: 26,

    fontWeight: "900",

    color: "#052e2e",

    marginBottom: 22,
  },

  image: {

    height: 240,

    justifyContent: "flex-end",
  },

  imageOverlay: {

    padding: 24,

    borderRadius: 28,
  },

  imageTitle: {

    color: "#fff",

    fontSize: 22,

    fontWeight: "900",
  },

  imageSub: {

    marginTop: 10,

    color:
      "rgba(255,255,255,0.8)",

    lineHeight: 22,
  },

  aiCard: {

    marginHorizontal: 20,

    marginTop: 30,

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

  monitorCard: {

    backgroundColor: "#fff",

    borderRadius: 26,

    padding: 22,

    marginBottom: 18,

    flexDirection: "row",

    justifyContent: "space-between",

    alignItems: "center",

    shadowColor: "#000",

    shadowOpacity: 0.05,

    shadowRadius: 12,

    elevation: 4,
  },

  monitorLeft: {

    flexDirection: "row",

    alignItems: "center",

    flex: 1,
  },

  monitorTitle: {

    color: "#052e2e",

    fontSize: 16,

    fontWeight: "800",
  },

  monitorSub: {

    marginTop: 6,

    color: "#64748b",

    fontSize: 13,
  },

  monitorStatus: {

    color: "#16a34a",

    fontWeight: "900",

    fontSize: 13,
  },

  button: {

    marginTop: 20,

    marginHorizontal: 20,

    backgroundColor: "#16a34a",

    paddingVertical: 20,

    borderRadius: 24,

    alignItems: "center",

    shadowColor: "#16a34a",

    shadowOpacity: 0.3,

    shadowRadius: 10,

    elevation: 6,
  },

  buttonText: {

    color: "#fff",

    fontSize: 16,

    fontWeight: "900",
  },
});