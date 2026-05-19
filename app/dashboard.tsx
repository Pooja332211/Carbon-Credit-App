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

import {
  useRouter,
} from "expo-router";

export default function Dashboard() {

  const router = useRouter();

  return (

    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
    >

      {/* HERO */}

      <ImageBackground
        source={{
          uri:
            "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1200&q=80",
        }}
        style={styles.hero}
      >

        <LinearGradient
          colors={[
            "rgba(0,0,0,0.25)",
            "rgba(0,0,0,0.82)",
          ]}
          style={styles.overlay}
        >

          <Text style={styles.brand}>
            ARKASHINE
          </Text>

          <Text style={styles.title}>
            Climate Intelligence Platform
          </Text>

          <Text style={styles.subtitle}>
            AI-powered regenerative agriculture and carbon credit ecosystem.
          </Text>

        </LinearGradient>

      </ImageBackground>

      {/* OVERVIEW */}

      <View style={styles.overview}>

        <View style={styles.overviewCard}>

          <Ionicons
            name="leaf"
            size={28}
            color="#22c55e"
          />

          <Text style={styles.overviewValue}>
            72
          </Text>

          <Text style={styles.overviewLabel}>
            Carbon Credits
          </Text>

        </View>

        <View style={styles.overviewCard}>

          <Ionicons
            name="earth"
            size={28}
            color="#0ea5e9"
          />

          <Text style={styles.overviewValue}>
            91
          </Text>

          <Text style={styles.overviewLabel}>
            ESG Score
          </Text>

        </View>

      </View>

      {/* PRIMARY FLOW */}

      <View style={styles.section}>

        <Text style={styles.sectionTitle}>
          Core Climate Workflow
        </Text>

        {/* ANALYSIS */}

        <TouchableOpacity
          style={styles.primaryCard}

          onPress={() =>
            router.push("/analysis")
          }
        >

          <Ionicons
            name="leaf"
            size={34}
            color="#22c55e"
          />

          <View style={styles.primaryContent}>

            <Text style={styles.primaryTitle}>
              Start AI Analysis
            </Text>

            <Text style={styles.primaryText}>
              Analyze soil health, climate risk and sustainability performance.
            </Text>

          </View>

          <Ionicons
            name="chevron-forward"
            size={24}
            color="#94a3b8"
          />

        </TouchableOpacity>

        {/* CARBON */}

        <TouchableOpacity
          style={styles.primaryCard}

          onPress={() =>
            router.push("/carbon-impact")
          }
        >

          <Ionicons
            name="bar-chart"
            size={34}
            color="#16a34a"
          />

          <View style={styles.primaryContent}>

            <Text style={styles.primaryTitle}>
              Carbon Impact
            </Text>

            <Text style={styles.primaryText}>
              View ESG performance and carbon sequestration insights.
            </Text>

          </View>

          <Ionicons
            name="chevron-forward"
            size={24}
            color="#94a3b8"
          />

        </TouchableOpacity>

        {/* MARKETPLACE */}

        <TouchableOpacity
          style={styles.primaryCard}

          onPress={() =>
            router.push("/marketplace")
          }
        >

          <Ionicons
            name="cart"
            size={34}
            color="#0ea5e9"
          />

          <View style={styles.primaryContent}>

            <Text style={styles.primaryTitle}>
              Carbon Marketplace
            </Text>

            <Text style={styles.primaryText}>
              Buy and explore verified regenerative agriculture credits.
            </Text>

          </View>

          <Ionicons
            name="chevron-forward"
            size={24}
            color="#94a3b8"
          />

        </TouchableOpacity>

        {/* SATELLITE */}

        <TouchableOpacity
          style={styles.primaryCard}

          onPress={() =>
            router.push(
              "/satellite-intelligence"
            )
          }
        >

          <Ionicons
            name="globe"
            size={34}
            color="#f59e0b"
          />

          <View style={styles.primaryContent}>

            <Text style={styles.primaryTitle}>
              Satellite Intelligence
            </Text>

            <Text style={styles.primaryText}>
              NDVI vegetation validation and climate monitoring system.
            </Text>

          </View>

          <Ionicons
            name="chevron-forward"
            size={24}
            color="#94a3b8"
          />

        </TouchableOpacity>

      </View>

      {/* ECOSYSTEM TOOLS */}

      <View style={styles.section}>

        <Text style={styles.sectionTitle}>
          Ecosystem Tools
        </Text>

        <View style={styles.toolsGrid}>

          {/* CALCULATOR */}

          <TouchableOpacity
            style={styles.toolCard}

            onPress={() =>
              router.push(
                "/carbon-calculator"
              )
            }
          >

            <Ionicons
              name="calculator"
              size={28}
              color="#16a34a"
            />

            <Text style={styles.toolText}>
              Calculator
            </Text>

          </TouchableOpacity>

          {/* GUIDE */}

          <TouchableOpacity
            style={styles.toolCard}

            onPress={() =>
              router.push(
                "/carbon-guide"
              )
            }
          >

            <Ionicons
              name="book"
              size={28}
              color="#0ea5e9"
            />

            <Text style={styles.toolText}>
              Carbon Guide
            </Text>

          </TouchableOpacity>

          {/* CERTIFICATE */}

          <TouchableOpacity
            style={styles.toolCard}

            onPress={() =>
              router.push(
                "/carbon-certificate"
              )
            }
          >

            <Ionicons
              name="ribbon"
              size={28}
              color="#f59e0b"
            />

            <Text style={styles.toolText}>
              Certificates
            </Text>

          </TouchableOpacity>

          {/* FEEDBACK */}

          <TouchableOpacity
            style={styles.toolCard}

            onPress={() =>
              router.push(
                "/community-feedback"
              )
            }
          >

            <Ionicons
              name="chatbubbles"
              size={28}
              color="#8b5cf6"
            />

            <Text style={styles.toolText}>
              Feedback
            </Text>

          </TouchableOpacity>

          {/* SCHEMES */}

          <TouchableOpacity
            style={styles.toolCard}

            onPress={() =>
              router.push("/schemes")
            }
          >

            <Ionicons
              name="document-text"
              size={28}
              color="#ef4444"
            />

            <Text style={styles.toolText}>
              Schemes
            </Text>

          </TouchableOpacity>

          {/* REPORTS */}

          <TouchableOpacity
            style={styles.toolCard}

            onPress={() =>
              router.push("/reports")
            }
          >

            <Ionicons
              name="folder-open"
              size={28}
              color="#14b8a6"
            />

            <Text style={styles.toolText}>
              Reports
            </Text>

          </TouchableOpacity>

        </View>

      </View>

      {/* AI SECTION */}

      <View style={styles.aiCard}>

        <View style={styles.aiTop}>

          <Ionicons
            name="sparkles"
            size={24}
            color="#fff"
          />

          <Text style={styles.aiTitle}>
            AI Climate Intelligence
          </Text>

        </View>

        <Text style={styles.aiText}>
          AI continuously evaluates regenerative agriculture,
          sustainability performance, NDVI vegetation health
          and carbon sequestration opportunities.
        </Text>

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

    fontSize: 36,

    fontWeight: "900",

    lineHeight: 44,
  },

  subtitle: {

    marginTop: 14,

    color:
      "rgba(255,255,255,0.82)",

    lineHeight: 24,

    fontSize: 15,
  },

  overview: {

    flexDirection: "row",

    justifyContent: "space-between",

    paddingHorizontal: 20,

    marginTop: -34,
  },

  overviewCard: {

    width: "48%",

    backgroundColor: "#fff",

    borderRadius: 28,

    padding: 24,

    alignItems: "center",

    elevation: 4,
  },

  overviewValue: {

    marginTop: 12,

    fontSize: 30,

    fontWeight: "900",

    color: "#052e2e",
  },

  overviewLabel: {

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

    marginBottom: 24,
  },

  primaryCard: {

    backgroundColor: "#fff",

    borderRadius: 28,

    padding: 22,

    marginBottom: 20,

    flexDirection: "row",

    alignItems: "center",

    elevation: 4,
  },

  primaryContent: {

    flex: 1,

    marginLeft: 18,
  },

  primaryTitle: {

    fontSize: 20,

    fontWeight: "900",

    color: "#052e2e",
  },

  primaryText: {

    marginTop: 8,

    color: "#64748b",

    lineHeight: 22,
  },

  toolsGrid: {

    flexDirection: "row",

    flexWrap: "wrap",

    justifyContent: "space-between",
  },

  toolCard: {

    width: "48%",

    backgroundColor: "#fff",

    borderRadius: 24,

    paddingVertical: 28,

    alignItems: "center",

    marginBottom: 18,

    elevation: 4,
  },

  toolText: {

    marginTop: 14,

    color: "#052e2e",

    fontWeight: "800",
  },

  aiCard: {

    marginHorizontal: 20,

    marginTop: 10,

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
});