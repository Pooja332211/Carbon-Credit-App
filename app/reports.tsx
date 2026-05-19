import React, {
  useEffect,
  useState,
} from "react";

import {
  Alert,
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

export default function Reports() {

  const [reports, setReports] =
    useState<any[]>([]);

  useEffect(() => {

    loadReports();

  }, []);

  const loadReports = async () => {

    try {

      // MOCK REALISTIC DATA

      const data = [

        {
          id: 1,

          crop_type:
            "Rice Farming",

          carbon_credits:
            72,

          esg_score:
            91,

          yearly_projection:
            54000,

          co2_offset:
            "2.5 Tons",

          verification:
            "ESG VERIFIED",

          date:
            "May 2026",
        },

        {
          id: 2,

          crop_type:
            "Millet Agriculture",

          carbon_credits:
            48,

          esg_score:
            87,

          yearly_projection:
            39000,

          co2_offset:
            "1.8 Tons",

          verification:
            "AI VERIFIED",

          date:
            "April 2026",
        },
      ];

      setReports(data);

    } catch (error) {

      console.log(error);
    }
  };

  const downloadReport = () => {

    Alert.alert(

      "Report Downloaded",

      "Sustainability report downloaded successfully."
    );
  };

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
          REPORT CENTER
        </Text>

        <Text style={styles.title}>
          Sustainability Reports
        </Text>

        <Text style={styles.subtitle}>
          AI-powered ESG analytics and regenerative agriculture intelligence reports.
        </Text>

      </LinearGradient>

      {/* OVERVIEW */}

      <View style={styles.overview}>

        <View style={styles.overviewCard}>

          <Ionicons
            name="leaf"
            size={28}
            color="#22c55e"
          />

          <Text style={styles.overviewValue}>
            120
          </Text>

          <Text style={styles.overviewLabel}>
            Total Credits
          </Text>

        </View>

        <View style={styles.overviewCard}>

          <Ionicons
            name="earth"
            size={28}
            color="#0ea5e9"
          />

          <Text style={styles.overviewValue}>
            89
          </Text>

          <Text style={styles.overviewLabel}>
            Avg ESG
          </Text>

        </View>

      </View>

      {/* REPORTS */}

      <View style={styles.section}>

        <Text style={styles.sectionTitle}>
          Generated Reports
        </Text>

        {

          reports.map(
            (
              item
            ) => (

              <View
                key={item.id}
                style={styles.reportCard}
              >

                {/* TOP */}

                <View style={styles.topRow}>

                  <View>

                    <Text style={styles.reportTitle}>
                      {item.crop_type}
                    </Text>

                    <Text style={styles.reportDate}>
                      {item.date}
                    </Text>

                  </View>

                  <View style={styles.badge}>

                    <Text style={styles.badgeText}>
                      {item.verification}
                    </Text>

                  </View>

                </View>

                {/* GRID */}

                <View style={styles.grid}>

                  <View style={styles.gridBox}>

                    <Text style={styles.gridValue}>
                      {item.carbon_credits}
                    </Text>

                    <Text style={styles.gridLabel}>
                      Credits
                    </Text>

                  </View>

                  <View style={styles.gridBox}>

                    <Text style={styles.gridValue}>
                      {item.esg_score}
                    </Text>

                    <Text style={styles.gridLabel}>
                      ESG Score
                    </Text>

                  </View>

                </View>

                {/* EXTRA */}

                <View style={styles.infoSection}>

                  <View style={styles.infoRow}>

                    <Text style={styles.infoLabel}>
                      Yearly Projection
                    </Text>

                    <Text style={styles.infoValue}>
                      ₹{item.yearly_projection}
                    </Text>

                  </View>

                  <View style={styles.infoRow}>

                    <Text style={styles.infoLabel}>
                      CO₂ Offset
                    </Text>

                    <Text style={styles.infoValue}>
                      {item.co2_offset}
                    </Text>

                  </View>

                </View>

                {/* BUTTON */}

                <TouchableOpacity
                  style={styles.button}
                  onPress={downloadReport}
                >

                  <Ionicons
                    name="download"
                    size={22}
                    color="#fff"
                  />

                  <Text style={styles.buttonText}>
                    Download Report
                  </Text>

                </TouchableOpacity>

              </View>
            ))
        }

      </View>

      {/* AI */}

      <View style={styles.aiCard}>

        <Ionicons
          name="sparkles"
          size={30}
          color="#22c55e"
        />

        <Text style={styles.aiTitle}>
          AI Sustainability Analytics
        </Text>

        <Text style={styles.aiText}>
          ARKASHINE AI generates sustainability projections,
          regenerative agriculture intelligence and carbon ecosystem evaluations.
        </Text>

      </View>

      <View style={{
        height: 120,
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

    paddingTop: 80,

    paddingBottom: 40,

    paddingHorizontal: 22,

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

    fontSize: 28,

    fontWeight: "900",

    color: "#052e2e",

    marginBottom: 24,
  },

  reportCard: {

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

  reportTitle: {

    fontSize: 22,

    fontWeight: "900",

    color: "#052e2e",
  },

  reportDate: {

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

  grid: {

    flexDirection: "row",

    justifyContent: "space-between",

    marginTop: 24,
  },

  gridBox: {

    width: "48%",

    backgroundColor: "#f8fafc",

    borderRadius: 20,

    padding: 20,

    alignItems: "center",
  },

  gridValue: {

    fontSize: 28,

    fontWeight: "900",

    color: "#052e2e",
  },

  gridLabel: {

    marginTop: 10,

    color: "#64748b",
  },

  infoSection: {

    marginTop: 24,
  },

  infoRow: {

    flexDirection: "row",

    justifyContent: "space-between",

    marginBottom: 16,
  },

  infoLabel: {

    color: "#64748b",
  },

  infoValue: {

    fontWeight: "900",

    color: "#052e2e",
  },

  button: {

    marginTop: 28,

    backgroundColor: "#16a34a",

    borderRadius: 22,

    paddingVertical: 18,

    flexDirection: "row",

    justifyContent: "center",

    alignItems: "center",
  },

  buttonText: {

    color: "#fff",

    fontWeight: "900",

    marginLeft: 10,
  },

  aiCard: {

    backgroundColor: "#065f46",

    marginHorizontal: 20,

    marginTop: 10,

    borderRadius: 30,

    padding: 26,
  },

  aiTitle: {

    color: "#fff",

    fontSize: 22,

    fontWeight: "900",

    marginTop: 18,
  },

  aiText: {

    marginTop: 14,

    color:
      "rgba(255,255,255,0.82)",

    lineHeight: 24,
  },
});