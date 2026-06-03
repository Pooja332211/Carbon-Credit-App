import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
  Alert
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { LineChart } from "react-native-chart-kit";
import {
  getCarbonHistory,
  getAnalyticsSummary,
  getWeather,
} from "../../services/api";
import { COLORS } from "../../constants/Theme";

export default function Dashboard() {
  const router = useRouter();
  const { width } = useWindowDimensions();

  const [summary, setSummary] = useState<any>(null);
  const [history, setHistory] = useState<any[]>([]);
  const [weatherData, setWeatherData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setIsLoading(true);
    try {
      const [summaryData, historyData, weatherJson] = await Promise.all([
        getAnalyticsSummary().catch(() => null),
        getCarbonHistory().catch(() => []),
        getWeather("Bangalore").catch(() => null)
      ]);

      if (summaryData) setSummary(summaryData);
      if (historyData && Array.isArray(historyData)) setHistory(historyData);
      if (weatherJson) setWeatherData(weatherJson);
    } catch (error) {
      console.log("Error loading dashboard data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const chartRecords = history
    .filter((item) => item && typeof item === "object")
    .slice()
    .reverse();

  const chartLabels = chartRecords.map((_, index) => `R${index + 1}`);
  const chartWidth = Math.max(width - 40, 320);

  const chartData = {
    labels: chartLabels.length > 0 ? chartLabels.slice(-6) : ["R1", "R2", "R3", "R4", "R5", "R6"],
    datasets: [
      {
        data: chartRecords.length > 0
          ? chartRecords.slice(-6).map((item) => Number(item.carbon_credits) || 0)
          : [12, 24, 38, 45, 58, 72],
      },
    ],
  };

  const chartConfig = {
    backgroundGradientFrom: "#ffffff",
    backgroundGradientTo: "#ffffff",
    decimalPlaces: 0,
    color: (opacity = 1) => `rgba(22, 163, 74, ${opacity})`,
    labelColor: (opacity = 1) => `rgba(71, 85, 105, ${opacity})`,
    style: {
      borderRadius: 24,
    },
    propsForDots: {
      r: "6",
      strokeWidth: "2",
      stroke: "#16a34a",
    },
  };

  const formatCurrency = (num: number) => {
    return "₹" + num.toLocaleString("en-IN");
  };

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={COLORS.primary} />
        <Text style={styles.loadingText}>Loading climate intelligence...</Text>
      </View>
    );
  }

  // Fallbacks for KPIs
  const carbonCredits = summary?.total_carbon_credits ?? 72;
  const sustainabilityScore = summary?.sustainability_score ?? 85;
  const estimatedIncome = summary?.total_yearly_projection ?? 154000;
  const esgScore = summary?.average_esg_score ?? 91;

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      
      {/* HEADER HERO */}
      <LinearGradient colors={["#052e2e", "#065f46"]} style={styles.hero}>
        <View style={styles.headerTop}>
          <View>
            <Text style={styles.brand}>ARKASHINE</Text>
            <Text style={styles.title}>Welcome back, Partner</Text>
          </View>
          <TouchableOpacity style={styles.profileBtn} onPress={() => router.push("/profile")}>
            <Ionicons name="person-circle" size={32} color="#fff" />
          </TouchableOpacity>
        </View>

        {/* Local Weather Status Badge */}
        {weatherData && (
          <View style={styles.weatherBadge}>
            <Ionicons name="partly-sunny" size={16} color="#bbf7d0" />
            <Text style={styles.weatherBadgeText}>
              {weatherData.temperature}°C, {weatherData.description} ({weatherData.city})
            </Text>
          </View>
        )}
      </LinearGradient>

      {/* KPI GRID */}
      <View style={styles.kpiContainer}>
        <View style={styles.kpiRow}>
          
          {/* Carbon Credits */}
          <View style={styles.kpiCard}>
            <View style={[styles.kpiIconBg, { backgroundColor: "#dcfce7" }]}>
              <Ionicons name="leaf" size={20} color="#166534" />
            </View>
            <Text style={styles.kpiValue}>{carbonCredits} ICU</Text>
            <Text style={styles.kpiLabel}>Carbon Credits</Text>
            <Text style={styles.kpiSub}>Verified Sequestration</Text>
          </View>

          {/* Sustainability Score */}
          <View style={styles.kpiCard}>
            <View style={[styles.kpiIconBg, { backgroundColor: "#e0f2fe" }]}>
              <Ionicons name="checkmark-circle-outline" size={20} color="#0369a1" />
            </View>
            <Text style={styles.kpiValue}>{sustainabilityScore}%</Text>
            <Text style={styles.kpiLabel}>Sustainability</Text>
            <Text style={styles.kpiSub}>Grade A+ Rating</Text>
          </View>
        </View>

        <View style={styles.kpiRow}>
          {/* Estimated Income */}
          <View style={styles.kpiCard}>
            <View style={[styles.kpiIconBg, { backgroundColor: "#fef3c7" }]}>
              <Ionicons name="wallet" size={20} color="#b45309" />
            </View>
            <Text style={styles.kpiValue}>{formatCurrency(estimatedIncome)}</Text>
            <Text style={styles.kpiLabel}>Projected Income</Text>
            <Text style={styles.kpiSub}>Yearly Forecast</Text>
          </View>

          {/* ESG Score */}
          <View style={styles.kpiCard}>
            <View style={[styles.kpiIconBg, { backgroundColor: "#f3e8ff" }]}>
              <Ionicons name="globe-outline" size={20} color="#6b21a8" />
            </View>
            <Text style={styles.kpiValue}>{esgScore}/100</Text>
            <Text style={styles.kpiLabel}>ESG Rating</Text>
            <Text style={styles.kpiSub}>Top 5% of Region</Text>
          </View>
        </View>
      </View>

      {/* QUICK ACTIONS */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Quick Tools</Text>
      </View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.actionsContainer}
      >
        <TouchableOpacity style={styles.actionBtn} onPress={() => router.push("/(tabs)/analytics")}>
          <LinearGradient colors={["#15803d", "#16a34a"]} style={styles.actionGradient}>
            <Ionicons name="calculator-outline" size={22} color="#fff" />
            <Text style={styles.actionText}>Calculator</Text>
          </LinearGradient>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionBtn} onPress={() => router.push("/maps/satellite-intelligence")}>
          <LinearGradient colors={["#0369a1", "#0284c7"]} style={styles.actionGradient}>
            <Ionicons name="image-outline" size={22} color="#fff" />
            <Text style={styles.actionText}>NDVI Map</Text>
          </LinearGradient>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionBtn} onPress={() => router.push("/schemes/schemes")}>
          <LinearGradient colors={["#a21caf", "#c084fc"]} style={styles.actionGradient}>
            <Ionicons name="journal-outline" size={22} color="#fff" />
            <Text style={styles.actionText}>Schemes</Text>
          </LinearGradient>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionBtn} onPress={() => router.push("/(tabs)/marketplace")}>
          <LinearGradient colors={["#b45309", "#d97706"]} style={styles.actionGradient}>
            <Ionicons name="cart-outline" size={22} color="#fff" />
            <Text style={styles.actionText}>Market</Text>
          </LinearGradient>
        </TouchableOpacity>
      </ScrollView>

      {/* ANALYTICS PREVIEW CHART */}
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <View>
            <Text style={styles.cardTitle}>Sequestration Trends</Text>
            <Text style={styles.cardSub}>Carbon Credit growth over report periods</Text>
          </View>
          <Ionicons name="trending-up" size={22} color="#16a34a" />
        </View>

        <LineChart
          data={chartData}
          width={chartWidth - 52}
          height={180}
          chartConfig={chartConfig}
          bezier
          style={styles.chart}
        />
      </View>

      {/* WEATHER ADVISORY */}
      {weatherData && (
        <View style={[styles.card, { backgroundColor: "#f8fafc" }]}>
          <View style={styles.cardHeader}>
            <View>
              <Text style={styles.cardTitle}>Weather Intelligence</Text>
              <Text style={styles.cardSub}>Advisory for {weatherData.city}</Text>
            </View>
            <Ionicons name="cloudy" size={22} color="#64748b" />
          </View>
          <View style={styles.weatherInfoRow}>
            <View style={styles.weatherInfoItem}>
              <Text style={styles.weatherInfoLabel}>Humidity</Text>
              <Text style={styles.weatherInfoVal}>{weatherData.humidity}%</Text>
            </View>
            <View style={styles.weatherInfoItem}>
              <Text style={styles.weatherInfoLabel}>Wind Speed</Text>
              <Text style={styles.weatherInfoVal}>{weatherData.wind_speed} m/s</Text>
            </View>
            <View style={styles.weatherInfoItem}>
              <Text style={styles.weatherInfoLabel}>Condition</Text>
              <Text style={styles.weatherInfoVal}>{weatherData.main}</Text>
            </View>
          </View>
          <Text style={styles.weatherAdvisoryText}>
            Advisory: Weather conditions are optimal for organic fertilizer applications. Proceed with crop health checkups.
          </Text>
        </View>
      )}

      {/* AI RECOMMENDATIONS PREVIEW */}
      <View style={styles.aiCard}>
        <View style={styles.aiTop}>
          <Ionicons name="sparkles" size={22} color="#fff" />
          <Text style={styles.aiTitle}>AI Recommendations Preview</Text>
        </View>
        <View style={styles.recsList}>
          <View style={styles.recItem}>
            <Ionicons name="checkmark-circle" size={18} color="#bbf7d0" />
            <Text style={styles.recText}>Reduce urea application by 10% next week to boost carbon retention score.</Text>
          </View>
          <View style={styles.recItem}>
            <Ionicons name="checkmark-circle" size={18} color="#bbf7d0" />
            <Text style={styles.recText}>Enable drip irrigation in rice fields to curb greenhouse gas release.</Text>
          </View>
        </View>
        <TouchableOpacity
          style={styles.moreRecsBtn}
          onPress={() => router.push("/ai/recommendations")}
        >
          <Text style={styles.moreRecsText}>View Detailed Insights</Text>
          <Ionicons name="arrow-forward" size={16} color="#fff" />
        </TouchableOpacity>
      </View>

      <View style={{ height: 100 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8fafc",
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#ffffff",
  },
  loadingText: {
    marginTop: 12,
    color: "#64748b",
    fontSize: 15,
    fontWeight: "500",
  },
  hero: {
    paddingTop: 70,
    paddingHorizontal: 22,
    paddingBottom: 36,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
  },
  headerTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  brand: {
    color: "#bbf7d0",
    fontWeight: "800",
    letterSpacing: 2,
    fontSize: 13,
  },
  title: {
    color: "#fff",
    fontSize: 26,
    fontWeight: "900",
    marginTop: 4,
  },
  profileBtn: {
    padding: 4,
  },
  weatherBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.12)",
    borderRadius: 999,
    paddingVertical: 6,
    paddingHorizontal: 12,
    marginTop: 16,
    alignSelf: "flex-start",
  },
  weatherBadgeText: {
    color: "#ffffff",
    fontSize: 13,
    fontWeight: "600",
    marginLeft: 6,
  },
  kpiContainer: {
    paddingHorizontal: 20,
    marginTop: -20,
  },
  kpiRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  kpiCard: {
    width: "48%",
    backgroundColor: "#ffffff",
    borderRadius: 24,
    padding: 16,
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.04,
    shadowRadius: 8,
  },
  kpiIconBg: {
    width: 38,
    height: 38,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },
  kpiValue: {
    fontSize: 20,
    fontWeight: "900",
    color: "#0f172a",
  },
  kpiLabel: {
    fontSize: 13,
    fontWeight: "700",
    color: "#475569",
    marginTop: 4,
  },
  kpiSub: {
    fontSize: 11,
    color: "#94a3b8",
    marginTop: 2,
  },
  sectionHeader: {
    paddingHorizontal: 22,
    marginTop: 12,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#0f172a",
  },
  actionsContainer: {
    paddingHorizontal: 20,
    paddingBottom: 8,
  },
  actionBtn: {
    marginRight: 12,
    borderRadius: 18,
    overflow: "hidden",
  },
  actionGradient: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 18,
  },
  actionText: {
    color: "#ffffff",
    fontWeight: "700",
    fontSize: 14,
    marginLeft: 8,
  },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 28,
    padding: 22,
    marginHorizontal: 20,
    marginTop: 16,
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.04,
    shadowRadius: 8,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "800",
    color: "#0f172a",
  },
  cardSub: {
    fontSize: 12,
    color: "#94a3b8",
    marginTop: 2,
  },
  chart: {
    marginVertical: 8,
    borderRadius: 16,
  },
  weatherInfoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  weatherInfoItem: {
    width: "30%",
    backgroundColor: "#ffffff",
    padding: 10,
    borderRadius: 14,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#e2e8f0",
  },
  weatherInfoLabel: {
    fontSize: 11,
    color: "#94a3b8",
    marginBottom: 4,
  },
  weatherInfoVal: {
    fontSize: 13,
    fontWeight: "700",
    color: "#0f172a",
  },
  weatherAdvisoryText: {
    fontSize: 13,
    color: "#475569",
    lineHeight: 18,
    marginTop: 4,
  },
  aiCard: {
    backgroundColor: "#065f46",
    borderRadius: 28,
    padding: 22,
    marginHorizontal: 20,
    marginTop: 20,
  },
  aiTop: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 14,
  },
  aiTitle: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "800",
    marginLeft: 8,
  },
  recsList: {
    marginBottom: 14,
  },
  recItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 10,
  },
  recText: {
    color: "#dcfce7",
    fontSize: 13,
    lineHeight: 18,
    marginLeft: 8,
    flex: 1,
  },
  moreRecsBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(255,255,255,0.12)",
    borderRadius: 16,
    paddingVertical: 10,
  },
  moreRecsText: {
    color: "#ffffff",
    fontWeight: "700",
    fontSize: 13,
    marginRight: 6,
  },
});
