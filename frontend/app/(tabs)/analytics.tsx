import React from "react";

import {
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import {
  Ionicons,
} from "@expo/vector-icons";

import {
  LinearGradient,
} from "expo-linear-gradient";

export default function Analytics() {

  return (

    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
    >

      {/* HERO */}

      <LinearGradient
        colors={[
          "#052e2e",
          "#065f46",
        ]}
        style={styles.hero}
      >

        <Text style={styles.brand}>
          AI ANALYTICS
        </Text>

        <Text style={styles.title}>
          Sustainability Intelligence Dashboard
        </Text>

        <Text style={styles.subtitle}>
          AI-driven regenerative agriculture and carbon intelligence analytics.
        </Text>

      </LinearGradient>

      {/* OVERVIEW */}

      <View style={styles.overviewRow}>

        {/* ESG */}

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

        {/* NDVI */}

        <View style={styles.overviewCard}>

          <Ionicons
            name="leaf"
            size={28}
            color="#22c55e"
          />

          <Text style={styles.overviewValue}>
            0.82
          </Text>

          <Text style={styles.overviewLabel}>
            NDVI Health
          </Text>

        </View>

      </View>

      {/* CARBON ANALYTICS */}

      <View style={styles.card}>

        <Text style={styles.cardTitle}>
          Carbon Intelligence
        </Text>

        <View style={styles.metricRow}>

          <Text style={styles.metricLabel}>
            Carbon Credits Generated
          </Text>

          <Text style={styles.metricValue}>
            72
          </Text>

        </View>

        <View style={styles.metricRow}>

          <Text style={styles.metricLabel}>
            Carbon Sequestration
          </Text>

          <Text style={styles.metricValue}>
            630kg CO₂
          </Text>

        </View>

        <View style={styles.metricRow}>

          <Text style={styles.metricLabel}>
            Sustainability Rating
          </Text>

          <Text style={styles.metricValue}>
            Excellent
          </Text>

        </View>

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
            AI Sustainability Insights
          </Text>

        </View>

        <Text style={styles.aiText}>
          AI analysis indicates strong regenerative agriculture performance,
          improved vegetation density and positive long-term sustainability trends.
        </Text>

      </View>

      {/* MONITORING */}

      <View style={styles.section}>

        <Text style={styles.sectionTitle}>
          Climate Monitoring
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
                Water Efficiency
              </Text>

              <Text style={styles.monitorSub}>
                Smart irrigation performance stable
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
                Soil Fertility
              </Text>

              <Text style={styles.monitorSub}>
                Organic carbon improving steadily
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
              name="trending-up"
              size={24}
              color="#f59e0b"
            />

            <View style={{
              marginLeft: 14,
            }}>

              <Text style={styles.monitorTitle}>
                Carbon Growth
              </Text>

              <Text style={styles.monitorSub}>
                Positive carbon credit trend detected
              </Text>

            </View>

          </View>

          <Text style={styles.monitorStatus}>
            ACTIVE
          </Text>

        </View>

      </View>

      {/* FINAL */}

      <View style={styles.finalCard}>

        <Text style={styles.finalTitle}>
          Sustainability Summary
        </Text>

        <Text style={styles.finalText}>
          ARKASHINE AI analytics combines NDVI monitoring,
          climate intelligence, carbon analysis and regenerative
          agriculture insights into one unified sustainability platform.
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

    paddingTop: 70,

    paddingHorizontal: 22,

    paddingBottom: 42,

    borderBottomLeftRadius: 36,

    borderBottomRightRadius: 36,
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

  overviewRow: {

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

    shadowColor: "#000",

    shadowOpacity: 0.05,

    shadowRadius: 12,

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

    textAlign: "center",
  },

  card: {

    marginHorizontal: 20,

    marginTop: 30,

    backgroundColor: "#fff",

    borderRadius: 30,

    padding: 26,

    shadowColor: "#000",

    shadowOpacity: 0.05,

    shadowRadius: 12,

    elevation: 4,
  },

  cardTitle: {

    fontSize: 24,

    fontWeight: "900",

    color: "#052e2e",

    marginBottom: 24,
  },

  metricRow: {

    flexDirection: "row",

    justifyContent: "space-between",

    marginBottom: 20,
  },

  metricLabel: {

    color: "#64748b",

    fontSize: 15,
  },

  metricValue: {

    color: "#052e2e",

    fontWeight: "900",

    fontSize: 16,
  },

  aiCard: {

    marginHorizontal: 20,

    marginTop: 24,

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

  monitorCard: {

    backgroundColor: "#fff",

    borderRadius: 28,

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

  finalCard: {

    marginHorizontal: 20,

    marginTop: 28,

    backgroundColor: "#fff",

    borderRadius: 30,

    padding: 26,

    shadowColor: "#000",

    shadowOpacity: 0.05,

    shadowRadius: 12,

    elevation: 4,
  },

  finalTitle: {

    fontSize: 24,

    fontWeight: "900",

    color: "#052e2e",
  },

  finalText: {

    marginTop: 16,

    lineHeight: 24,

    color: "#475569",

    fontSize: 15,
  },
});