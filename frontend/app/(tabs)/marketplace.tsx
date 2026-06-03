import React, {
  useEffect,
  useState,
} from "react";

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
  getMarketplace,
} from "../../services/api";

export default function Marketplace() {

  const [marketData, setMarketData] =
    useState<any[]>([]);

  useEffect(() => {

    loadMarketplace();

  }, []);

  const loadMarketplace = async () => {

    try {

      const data =
        await getMarketplace();

      setMarketData(data);

    } catch (error) {

      console.log(error);
    }
  };

  const totalCredits = marketData.reduce(
    (sum, item) =>
      sum + (Number(item.carbon_credits) || 0),
    0
  );

  const verifiedProjects =
    marketData.length;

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
            "rgba(0,0,0,0.3)",
            "rgba(0,0,0,0.82)",
          ]}
          style={styles.overlay}
        >

          <Text style={styles.brand}>
            ESG MARKETPLACE
          </Text>

          <Text style={styles.title}>
            Verified Carbon Credit Exchange
          </Text>

          <Text style={styles.subtitle}>
            Buy sustainability-backed regenerative agriculture carbon credits.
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
            {totalCredits}
          </Text>

          <Text style={styles.overviewLabel}>
            Credits Available
          </Text>

        </View>

        <View style={styles.overviewCard}>

          <Ionicons
            name="earth"
            size={28}
            color="#0ea5e9"
          />

          <Text style={styles.overviewValue}>
            {verifiedProjects}
          </Text>

          <Text style={styles.overviewLabel}>
            Verified Projects
          </Text>

        </View>

      </View>

      {/* SECTION */}

      <View style={styles.section}>

        <Text style={styles.sectionTitle}>
          Carbon Credit Listings
        </Text>

        {
          marketData.map(
            (item, index) => (

              <View
                key={index}
                style={styles.marketCard}
              >

                <View style={styles.topRow}>

                  <View>

                    <Text style={styles.marketTitle}>
                      {item.crop_type}
                    </Text>

                    <Text style={styles.marketLocation}>
                      {item.state}
                    </Text>

                  </View>

                  <View style={styles.badge}>

                    <Text style={styles.badgeText}>
                      {item.verification_status}
                    </Text>

                  </View>

                </View>

                <View style={styles.statsGrid}>

                  <View style={styles.statBox}>

                    <Text style={styles.statValue}>
                      {item.carbon_credits}
                    </Text>

                    <Text style={styles.statLabel}>
                      Credits
                    </Text>

                  </View>

                  <View style={styles.statBox}>

                    <Text style={styles.statValue}>
                      Rs {item.market_rate}
                    </Text>

                    <Text style={styles.statLabel}>
                      Market Rate
                    </Text>

                  </View>

                </View>

                <View style={styles.extraBox}>

                  <Text style={styles.extraText}>
                    CO₂ Offset:
                    {" "}
                    {item.co2_offset}
                  </Text>

                  <Text style={styles.extraText}>
                    Trust Score:
                    {" "}
                    {item.trust_score}/100
                  </Text>

                  <Text style={styles.extraText}>
                    ESG Score:
                    {" "}
                    {item.esg_score}
                  </Text>

                </View>

                <TouchableOpacity
                  style={styles.buyButton}
                >

                  <Ionicons
                    name="cart"
                    size={20}
                    color="#fff"
                  />

                  <Text style={styles.buyText}>
                    Buy Carbon Credits
                  </Text>

                </TouchableOpacity>

              </View>
            ))
        }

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
            AI Marketplace Intelligence
          </Text>

        </View>

        <Text style={styles.aiText}>
          AI evaluates sustainability trust score,
          NDVI vegetation validation, regenerative farming quality
          and ESG compliance before marketplace listing approval.
        </Text>

      </View>

      {/* FINAL */}

      <View style={styles.finalCard}>

        <Text style={styles.finalTitle}>
          Climate-Tech Ecosystem
        </Text>

        <Text style={styles.finalText}>
          ARKASHINE enables farmers, organizations and sustainability buyers
          to participate in a transparent regenerative agriculture carbon economy.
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

    fontSize: 28,

    fontWeight: "900",

    color: "#052e2e",
  },

  overviewLabel: {

    marginTop: 8,

    color: "#64748b",

    textAlign: "center",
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

  marketCard: {

    backgroundColor: "#fff",

    borderRadius: 30,

    padding: 24,

    marginBottom: 24,

    elevation: 4,
  },

  topRow: {

    flexDirection: "row",

    justifyContent: "space-between",

    alignItems: "flex-start",
  },

  marketTitle: {

    fontSize: 22,

    fontWeight: "900",

    color: "#052e2e",
  },

  marketLocation: {

    marginTop: 8,

    color: "#64748b",
  },

  badge: {

    backgroundColor: "#dcfce7",

    paddingHorizontal: 12,

    paddingVertical: 8,

    borderRadius: 999,
  },

  badgeText: {

    color: "#166534",

    fontWeight: "800",

    fontSize: 11,
  },

  statsGrid: {

    flexDirection: "row",

    justifyContent: "space-between",

    marginTop: 26,
  },

  statBox: {

    width: "48%",

    backgroundColor: "#f8fafc",

    borderRadius: 20,

    padding: 18,

    alignItems: "center",
  },

  statValue: {

    fontSize: 24,

    fontWeight: "900",

    color: "#052e2e",
  },

  statLabel: {

    marginTop: 8,

    color: "#64748b",
  },

  extraBox: {

    marginTop: 22,
  },

  extraText: {

    color: "#64748b",

    marginBottom: 10,

    fontSize: 14,
  },

  buyButton: {

    marginTop: 26,

    backgroundColor: "#16a34a",

    borderRadius: 20,

    paddingVertical: 18,

    flexDirection: "row",

    justifyContent: "center",

    alignItems: "center",
  },

  buyText: {

    color: "#fff",

    fontWeight: "900",

    marginLeft: 10,

    fontSize: 15,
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

  finalCard: {

    marginHorizontal: 20,

    marginTop: 30,

    backgroundColor: "#fff",

    borderRadius: 30,

    padding: 26,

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
