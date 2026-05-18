import React, {
  useEffect,

  useState,
} from "react";

import {
  Dimensions,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import {
  LineChart,
} from "react-native-chart-kit";

import {
  API_BASE_URL,
} from "../services/api";

const screenWidth =
  Dimensions.get("window").width;

export default function Analytics() {

  const [

    analytics,

    setAnalytics,

  ] = useState<any[]>([]);

  useEffect(() => {

    fetchAnalytics();

  }, []);

  const fetchAnalytics =
    async () => {

    try {

      const response = await fetch(

`${API_BASE_URL}/analytics-history/`

      );

      const data =
        await response.json();

      setAnalytics(data);

    } catch (error) {

      console.log(error);
    }
  };

  const earningsData =
    analytics.map(
      (item) => item.earnings
    );

  return (

    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
    >

      <Text style={styles.heading}>
        Analytics Dashboard 📊
      </Text>

      {/* LIVE STATS */}

      <View style={styles.statsGrid}>

        <View style={styles.card}>

          <Text style={styles.cardNumber}>
            {analytics.length}
          </Text>

          <Text style={styles.cardLabel}>
            Reports
          </Text>

        </View>

        <View style={styles.card}>

          <Text style={styles.cardNumber}>
            ₹38K+
          </Text>

          <Text style={styles.cardLabel}>
            Earnings
          </Text>

        </View>

      </View>

      {/* CHART */}

      {

        earningsData.length > 0 && (

          <LineChart

            data={{

              labels:
                earningsData.map(
                  (_, index) =>
                    `#${index + 1}`
                ),

              datasets: [
                {
                  data:
                    earningsData,
                },
              ],
            }}

            width={
              screenWidth - 30
            }

            height={240}

            yAxisSuffix="₹"

            chartConfig={{

              backgroundGradientFrom:
                "#063B3B",

              backgroundGradientTo:
                "#0B4F4F",

              decimalPlaces: 0,

              color: (
                opacity = 1
              ) =>

                `rgba(255,255,255,${opacity})`,

              labelColor: (
                opacity = 1
              ) =>

                `rgba(255,255,255,${opacity})`,

              style: {

                borderRadius: 24,
              },

              propsForDots: {

                r: "6",

                strokeWidth: "2",

                stroke: "#A3E635",
              },
            }}

            bezier

            style={styles.chart}
          />
        )
      }

      {/* HISTORY */}

      <Text style={styles.sectionTitle}>
        Carbon History 🌱
      </Text>

      {

        analytics.map(
          (item, index) => (

            <View
              key={index}
              style={styles.historyCard}
            >

              <Text
                style={styles.historyTitle}
              >
                {item.farmer_name}
              </Text>

              <Text
                style={styles.historyText}
              >
                Earnings:
                ₹{item.earnings}
              </Text>

              <Text
                style={styles.historyText}
              >
                ESG:
                {item.esg_status}
              </Text>

              <Text
                style={styles.historyText}
              >
                Climate Score:
                {item.climate_score}
              </Text>

            </View>
          )
        )
      }

      <View style={{ height: 120 }} />

    </ScrollView>
  );
}

const styles = StyleSheet.create({

  container: {

    flex: 1,

    backgroundColor: "#F3F7F4",

    paddingTop: 70,

    paddingHorizontal: 16,
  },

  heading: {

    fontSize: 34,

    fontWeight: "900",

    color: "#063B3B",

    marginBottom: 30,
  },

  statsGrid: {

    flexDirection: "row",

    justifyContent: "space-between",

    marginBottom: 24,
  },

  card: {

    width: "48%",

    backgroundColor: "#ffffff",

    borderRadius: 24,

    paddingVertical: 30,

    alignItems: "center",

    shadowColor: "#000",

    shadowOpacity: 0.06,

    shadowRadius: 8,

    elevation: 3,
  },

  cardNumber: {

    fontSize: 34,

    fontWeight: "900",

    color: "#16A34A",
  },

  cardLabel: {

    marginTop: 10,

    fontSize: 16,

    fontWeight: "700",

    color: "#6B7280",
  },

  chart: {

    marginVertical: 20,

    borderRadius: 24,
  },

  sectionTitle: {

    fontSize: 28,

    fontWeight: "800",

    color: "#063B3B",

    marginTop: 20,

    marginBottom: 20,
  },

  historyCard: {

    backgroundColor: "#ffffff",

    borderRadius: 24,

    padding: 22,

    marginBottom: 18,

    shadowColor: "#000",

    shadowOpacity: 0.06,

    shadowRadius: 8,

    elevation: 3,
  },

  historyTitle: {

    fontSize: 22,

    fontWeight: "800",

    color: "#16A34A",

    marginBottom: 10,
  },

  historyText: {

    fontSize: 16,

    color: "#374151",

    marginBottom: 6,
  },
});