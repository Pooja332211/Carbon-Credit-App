import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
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

  // User profile definition (Rajesh Kumar is the authenticated user)
  const LOGGED_IN_USER = {
    name: "Rajesh Kumar",
    email: "rajesh@gmail.com",
    state: "Punjab",
    crop_type: "Rice",
    farm_size: 12
  };

  const loadData = async () => {
    setIsLoading(true);
    try {
      const historyData = await getCarbonHistory().catch(() => []);
      if (historyData && Array.isArray(historyData)) {
        setHistory(historyData);
      }

      // Filter reports by logged-in user's state & crop type to prevent data leakage
      const userHistoryData = historyData.filter((item: any) => 
        item &&
        item.crop_type &&
        item.state &&
        item.crop_type.toLowerCase() === LOGGED_IN_USER.crop_type.toLowerCase() &&
        item.state.toLowerCase() === LOGGED_IN_USER.state.toLowerCase()
      );

      const latest = userHistoryData && userHistoryData.length > 0 ? userHistoryData[0] : null;

      let weatherJson = null;
      if (latest) {
        // Priority weather resolution: Assessment state/city -> API
        const city = latest.state ? stateToCity(latest.state) : "Bangalore";
        weatherJson = await getWeather(city).catch(() => null);
      }

      const summaryData = await getAnalyticsSummary().catch(() => null);

      if (summaryData) setSummary(summaryData);
      if (weatherJson) setWeatherData(weatherJson);
    } catch (error) {
      console.log("Error loading dashboard data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const stateToCity = (stateName: string) => {
    const st = String(stateName).trim().toLowerCase();
    if (st.includes("karnataka")) return "Bangalore";
    if (st.includes("maharashtra")) return "Mumbai";
    if (st.includes("punjab")) return "Ludhiana";
    return "Bangalore";
  };

  const userHistory = history.filter((item: any) => 
    item &&
    item.crop_type &&
    item.state &&
    item.crop_type.toLowerCase() === LOGGED_IN_USER.crop_type.toLowerCase() &&
    item.state.toLowerCase() === LOGGED_IN_USER.state.toLowerCase()
  );

  const hasAssessments = userHistory.length > 0;
  const latestAssessment = hasAssessments ? userHistory[0] : null;

  // Chart Setup - use userHistory
  const chartRecords = userHistory
    .filter((item) => item && typeof item === "object")
    .slice()
    .reverse();

  const chartLabels = chartRecords.map((_, index) => `A${index + 1}`);
  const chartWidth = Math.max(width - 40, 320);

  const chartData = {
    labels: chartLabels.length > 0 ? chartLabels.slice(-6) : ["A1", "A2", "A3", "A4", "A5", "A6"],
    datasets: [
      {
        data: chartRecords.length > 0
          ? chartRecords.slice(-6).map((item) => Number(item.carbon_credits) || 0)
          : [0, 0, 0, 0, 0, 0],
      },
    ],
  };

  const chartConfig = {
    backgroundGradientFrom: "#ffffff",
    backgroundGradientTo: "#ffffff",
    decimalPlaces: 1,
    color: (opacity = 1) => `rgba(22, 163, 74, ${opacity})`,
    labelColor: (opacity = 1) => `rgba(71, 85, 105, ${opacity})`,
    style: {
      borderRadius: 24,
    },
    propsForDots: {
      r: "5",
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

  // KPIs derived dynamically from userHistory to prevent global data mixing
  const carbonCredits = hasAssessments
    ? userHistory.reduce((sum, item) => sum + (item.carbon_credits || 0), 0)
    : 0;

  const sustainabilityScore = hasAssessments
    ? userHistory.reduce((sum, item) => sum + (item.sustainability_score || 0), 0) / userHistory.length
    : 0;

  const estimatedIncome = hasAssessments
    ? userHistory.reduce((sum, item) => sum + (item.yearly_projection || 0), 0)
    : 0;

  const esgScore = hasAssessments
    ? userHistory.reduce((sum, item) => sum + (item.esg_score || 0), 0) / userHistory.length
    : 0;

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      
      {/* HEADER HERO */}
      <LinearGradient colors={["#052e2e", "#065f46"]} style={styles.hero}>
        <View style={styles.headerTop}>
          <View>
            <Text style={styles.brand}>ARKASHINE • {LOGGED_IN_USER.name}</Text>
            <Text style={styles.title}>Climate Hub</Text>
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

        {/* PROMINENT CTA TO START ASSESSMENT */}
        <TouchableOpacity
          style={styles.heroCtaBtn}
          onPress={() => router.push("/(tabs)/assessment")}
        >
          <Ionicons name="calculator" size={20} color="#052e2e" />
          <Text style={styles.heroCtaText}>Start Carbon Assessment</Text>
          <Ionicons name="arrow-forward" size={16} color="#052e2e" />
        </TouchableOpacity>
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
            <Text style={styles.kpiLabel}>Total Credits</Text>
            <Text style={styles.kpiSub}>Verified Offsets</Text>
          </View>

          {/* Sustainability Score */}
          <View style={styles.kpiCard}>
            <View style={[styles.kpiIconBg, { backgroundColor: "#e0f2fe" }]}>
              <Ionicons name="checkmark-circle-outline" size={20} color="#0369a1" />
            </View>
            <Text style={styles.kpiValue}>{Math.round(sustainabilityScore)}%</Text>
            <Text style={styles.kpiLabel}>Sustainability</Text>
            <Text style={styles.kpiSub}>Average Score</Text>
          </View>
        </View>

        <View style={styles.kpiRow}>
          {/* Estimated Income */}
          <View style={styles.kpiCard}>
            <View style={[styles.kpiIconBg, { backgroundColor: "#fef3c7" }]}>
              <Ionicons name="wallet" size={20} color="#b45309" />
            </View>
            <Text style={styles.kpiValue}>{formatCurrency(estimatedIncome)}</Text>
            <Text style={styles.kpiLabel}>Estimated Income</Text>
            <Text style={styles.kpiSub}>Cumulative Projection</Text>
          </View>

          {/* ESG Score */}
          <View style={styles.kpiCard}>
            <View style={[styles.kpiIconBg, { backgroundColor: "#f3e8ff" }]}>
              <Ionicons name="globe-outline" size={20} color="#6b21a8" />
            </View>
            <Text style={styles.kpiValue}>{Math.round(esgScore)}/100</Text>
            <Text style={styles.kpiLabel}>ESG Rating</Text>
            <Text style={styles.kpiSub}>Average Performance</Text>
          </View>
        </View>
      </View>

      {/* QUICK ACTIONS */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Workflow Quick Actions</Text>
      </View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.actionsContainer}
      >
        <TouchableOpacity style={styles.actionBtn} onPress={() => router.push("/(tabs)/assessment")}>
          <LinearGradient colors={["#15803d", "#16a34a"]} style={styles.actionGradient}>
            <Ionicons name="calculator-outline" size={22} color="#fff" />
            <Text style={styles.actionText}>Assessment Wizard</Text>
          </LinearGradient>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionBtn} onPress={() => router.push("/maps/satellite-intelligence")}>
          <LinearGradient colors={["#0369a1", "#0284c7"]} style={styles.actionGradient}>
            <Ionicons name="image-outline" size={22} color="#fff" />
            <Text style={styles.actionText}>NDVI Sat Map</Text>
          </LinearGradient>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionBtn} onPress={() => router.push("/schemes/schemes")}>
          <LinearGradient colors={["#a21caf", "#c084fc"]} style={styles.actionGradient}>
            <Ionicons name="journal-outline" size={22} color="#fff" />
            <Text style={styles.actionText}>Schemes</Text>
          </LinearGradient>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionBtn} onPress={() => router.push("/marketplace")}>
          <LinearGradient colors={["#b45309", "#d97706"]} style={styles.actionGradient}>
            <Ionicons name="cart-outline" size={22} color="#fff" />
            <Text style={styles.actionText}>Marketplace</Text>
          </LinearGradient>
        </TouchableOpacity>
      </ScrollView>

      {/* DYNAMIC CONTENT SWITCH: HAS ASSESSMENTS OR EMPTY STATE */}
      {!hasAssessments ? (
        <View style={styles.emptyCardContainer}>
          {/* Main Empty Notice */}
          <View style={styles.emptyCard}>
            <View style={styles.emptyIconBg}>
              <Ionicons name="leaf-outline" size={42} color="#16a34a" />
            </View>
            <Text style={styles.emptyTitle}>No Assessments Found</Text>
            <Text style={styles.emptyDesc}>
              Complete your first assessment to calculate carbon offsets, verify sustainability rankings, and unlock eco-marketplace listings.
            </Text>
            <TouchableOpacity
              style={styles.emptyCtaBtn}
              onPress={() => router.push("/(tabs)/assessment")}
            >
              <Text style={styles.emptyCtaText}>Run Guided Assessment</Text>
              <Ionicons name="arrow-forward" size={16} color="#fff" style={{ marginLeft: 6 }} />
            </TouchableOpacity>
          </View>

          {/* Placeholders for Other Cards */}
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <View>
                <Text style={styles.cardTitle}>Localized Climate</Text>
                <Text style={styles.cardSub}>Weather Status</Text>
              </View>
              <Ionicons name="sunny-outline" size={22} color="#94a3b8" />
            </View>
            <Text style={styles.placeholderValue}>Not Available</Text>
          </View>

          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <View>
                <Text style={styles.cardTitle}>NDVI Vegetation Health</Text>
                <Text style={styles.cardSub}>Satellite Intelligence</Text>
              </View>
              <Ionicons name="globe-outline" size={22} color="#94a3b8" />
            </View>
            <Text style={styles.placeholderValue}>Not Available</Text>
          </View>

          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <View>
                <Text style={styles.cardTitle}>Recent Reports</Text>
                <Text style={styles.cardSub}>Sustainability Certificate Files</Text>
              </View>
              <Ionicons name="document-text-outline" size={22} color="#94a3b8" />
            </View>
            <Text style={styles.placeholderValue}>No reports available</Text>
          </View>

          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <View>
                <Text style={styles.cardTitle}>Marketplace Exchange</Text>
                <Text style={styles.cardSub}>Buy & Sell Credits</Text>
              </View>
              <Ionicons name="cart-outline" size={22} color="#94a3b8" />
            </View>
            <Text style={styles.placeholderValue}>
              Complete a carbon assessment before accessing the marketplace
            </Text>
          </View>

          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <View>
                <Text style={styles.cardTitle}>Sequestration Growth</Text>
                <Text style={styles.cardSub}>Credit History Chart</Text>
              </View>
              <Ionicons name="analytics-outline" size={22} color="#94a3b8" />
            </View>
            <Text style={styles.placeholderValue}>Complete an assessment to view trends</Text>
          </View>

          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <View>
                <Text style={styles.cardTitle}>Assessment History</Text>
                <Text style={styles.cardSub}>Calculation Logs</Text>
              </View>
              <Ionicons name="time-outline" size={22} color="#94a3b8" />
            </View>
            <Text style={styles.placeholderValue}>No records found</Text>
          </View>
        </View>
      ) : (
        <>
          {/* LATEST ASSESSMENT SUMMARY CARD */}
          {latestAssessment && (
            <View style={styles.card}>
              <View style={styles.cardHeader}>
                <View>
                  <Text style={styles.cardTitle}>Latest Assessment</Text>
                  <Text style={styles.cardSub}>
                    {latestAssessment.crop_type} Farming • {latestAssessment.state}
                  </Text>
                </View>
                <View style={styles.activeBadge}>
                  <Text style={styles.activeBadgeText}>ACTIVE</Text>
                </View>
              </View>

              <View style={styles.latestGrid}>
                <View style={styles.latestCol}>
                  <Text style={styles.latestVal}>{latestAssessment.farm_size} Acres</Text>
                  <Text style={styles.latestLbl}>Farm Size</Text>
                </View>
                <View style={styles.latestCol}>
                  <Text style={styles.latestVal}>{latestAssessment.carbon_credits} ICU</Text>
                  <Text style={styles.latestLbl}>Credits Earned</Text>
                </View>
                <View style={styles.latestCol}>
                  <Text style={styles.latestVal}>{latestAssessment.esg_score}/100</Text>
                  <Text style={styles.latestLbl}>ESG Score</Text>
                </View>
              </View>

              <TouchableOpacity
                style={styles.latestBtn}
                onPress={() => router.push("/(tabs)/assessment")}
              >
                <Text style={styles.latestBtnText}>Open Assessment Wizard Flow</Text>
                <Ionicons name="chevron-forward" size={16} color="#16a34a" />
              </TouchableOpacity>
            </View>
          )}

          {/* SEQUESTRATION TREND CHART */}
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <View>
                <Text style={styles.cardTitle}>Sequestration Growth</Text>
                <Text style={styles.cardSub}>Carbon Credit history across assessment logs</Text>
              </View>
              <Ionicons name="analytics" size={22} color="#16a34a" />
            </View>

            {userHistory.length >= 2 ? (
              <LineChart
                data={chartData}
                width={chartWidth - 52}
                height={180}
                chartConfig={chartConfig}
                bezier
                style={styles.chart}
              />
            ) : (
              <View style={styles.emptyChartPlaceholder}>
                <Ionicons name="stats-chart-outline" size={32} color="#94a3b8" />
                <Text style={styles.emptyChartText}>
                  Complete at least 2 assessments to view trend chart.
                </Text>
              </View>
            )}
          </View>
        </>
      )}

      {/* WEATHER SUMMARY CARD */}
      {weatherData && (
        <View style={[styles.card, { backgroundColor: "#f8fafc" }]}>
          <View style={styles.cardHeader}>
            <View>
              <Text style={styles.cardTitle}>Localized Climate</Text>
              <Text style={styles.cardSub}>Weather advisory for {weatherData.city}</Text>
            </View>
            <Ionicons name="sunny" size={22} color="#f59e0b" />
          </View>
          <View style={styles.weatherInfoRow}>
            <View style={styles.weatherInfoItem}>
              <Text style={styles.weatherInfoLabel}>Humidity</Text>
              <Text style={styles.weatherInfoVal}>{weatherData.humidity}%</Text>
            </View>
            <View style={styles.weatherInfoItem}>
              <Text style={styles.weatherInfoLabel}>Wind</Text>
              <Text style={styles.weatherInfoVal}>{weatherData.wind_speed} m/s</Text>
            </View>
            <View style={styles.weatherInfoItem}>
              <Text style={styles.weatherInfoLabel}>Condition</Text>
              <Text style={styles.weatherInfoVal}>{weatherData.weather}</Text>
            </View>
          </View>
          <Text style={styles.weatherAdvisoryText}>
            Advisory: {weatherData.sustainability_advice && weatherData.sustainability_advice.length > 0 ? weatherData.sustainability_advice[0] : "Present parameters suggest favorable soil moisture. Carbon retention practices remain stable."}
          </Text>
        </View>
      )}

      {/* PROGRESS TRACKER */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Sustainability Milestones</Text>
        <Text style={styles.cardSub}>Complete your eco-certification journey</Text>
        
        <View style={styles.trackerList}>
          <View style={styles.trackerItem}>
            <Ionicons
              name={hasAssessments ? "checkmark-circle" : "ellipse-outline"}
              size={22}
              color={hasAssessments ? "#16a34a" : "#94a3b8"}
            />
            <Text style={[styles.trackerText, hasAssessments && styles.trackerTextDone]}>
              Guided Carbon Assessment
            </Text>
          </View>

          <View style={styles.trackerItem}>
            <Ionicons
              name={hasAssessments ? "checkmark-circle" : "ellipse-outline"}
              size={22}
              color={hasAssessments ? "#16a34a" : "#94a3b8"}
            />
            <Text style={[styles.trackerText, hasAssessments && styles.trackerTextDone]}>
              Receive AI Agronomic Advisory
            </Text>
          </View>

          <View style={styles.trackerItem}>
            <Ionicons
              name={hasAssessments ? "checkmark-circle" : "ellipse-outline"}
              size={22}
              color={hasAssessments ? "#16a34a" : "#94a3b8"}
            />
            <Text style={[styles.trackerText, hasAssessments && styles.trackerTextDone]}>
              List Credits on ESG Marketplace
            </Text>
          </View>

          <View style={styles.trackerItem}>
            <Ionicons
              name={hasAssessments ? "checkmark-circle" : "ellipse-outline"}
              size={22}
              color={hasAssessments ? "#16a34a" : "#94a3b8"}
            />
            <Text style={[styles.trackerText, hasAssessments && styles.trackerTextDone]}>
              Download Offset Certificate
            </Text>
          </View>
        </View>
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
    fontWeight: "600",
  },
  hero: {
    paddingTop: 75,
    paddingHorizontal: 22,
    paddingBottom: 40,
    borderBottomLeftRadius: 36,
    borderBottomRightRadius: 36,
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
    fontSize: 12,
  },
  title: {
    color: "#fff",
    fontSize: 30,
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
    marginTop: 14,
    alignSelf: "flex-start",
  },
  weatherBadgeText: {
    color: "#ffffff",
    fontSize: 12,
    fontWeight: "600",
    marginLeft: 6,
  },
  heroCtaBtn: {
    backgroundColor: "#bbf7d0",
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: 20,
    marginTop: 22,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  heroCtaText: {
    color: "#052e2e",
    fontWeight: "800",
    fontSize: 15,
    flex: 1,
    marginLeft: 10,
  },
  kpiContainer: {
    paddingHorizontal: 20,
    marginTop: -24,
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
    padding: 18,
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
    fontSize: 22,
    fontWeight: "900",
    color: "#0f172a",
  },
  kpiLabel: {
    fontSize: 13,
    fontWeight: "800",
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
    marginTop: 14,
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
    fontWeight: "800",
    fontSize: 14,
    marginLeft: 8,
  },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 28,
    padding: 22,
    marginHorizontal: 20,
    marginTop: 20,
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.04,
    shadowRadius: 8,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 20,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#0f172a",
  },
  cardSub: {
    fontSize: 12,
    color: "#64748b",
    marginTop: 4,
  },
  activeBadge: {
    backgroundColor: "#dcfce7",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  activeBadgeText: {
    color: "#15803d",
    fontSize: 10,
    fontWeight: "800",
  },
  latestGrid: {
    flexDirection: "row",
    justifyContent: "space-between",
    borderBottomWidth: 1,
    borderBottomColor: "#f1f5f9",
    paddingBottom: 20,
  },
  latestCol: {
    alignItems: "center",
    width: "31%",
  },
  latestVal: {
    fontSize: 16,
    fontWeight: "900",
    color: "#0f172a",
  },
  latestLbl: {
    fontSize: 12,
    color: "#64748b",
    marginTop: 4,
    fontWeight: "600",
  },
  latestBtn: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 18,
  },
  latestBtnText: {
    color: "#16a34a",
    fontWeight: "800",
    fontSize: 14,
  },
  chart: {
    borderRadius: 16,
    marginVertical: 8,
  },
  emptyCard: {
    backgroundColor: "#fff",
    borderRadius: 28,
    padding: 28,
    marginHorizontal: 20,
    marginTop: 20,
    alignItems: "center",
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.04,
    shadowRadius: 8,
  },
  emptyIconBg: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#ecfdf5",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: "900",
    color: "#0f172a",
  },
  emptyDesc: {
    fontSize: 14,
    lineHeight: 22,
    color: "#475569",
    textAlign: "center",
    marginTop: 10,
    marginBottom: 24,
  },
  emptyCtaBtn: {
    backgroundColor: "#16a34a",
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: 24,
    flexDirection: "row",
    alignItems: "center",
  },
  emptyCtaText: {
    color: "#fff",
    fontWeight: "800",
    fontSize: 15,
  },
  weatherInfoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  weatherInfoItem: {
    width: "30%",
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 12,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#e2e8f0",
  },
  weatherInfoLabel: {
    color: "#64748b",
    fontSize: 11,
    fontWeight: "600",
  },
  weatherInfoVal: {
    color: "#0f172a",
    fontSize: 14,
    fontWeight: "800",
    marginTop: 4,
  },
  weatherAdvisoryText: {
    color: "#475569",
    fontSize: 13,
    lineHeight: 18,
    fontWeight: "500",
  },
  trackerList: {
    marginTop: 10,
  },
  trackerItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 14,
  },
  trackerText: {
    fontSize: 14,
    color: "#64748b",
    fontWeight: "700",
    marginLeft: 10,
  },
  trackerTextDone: {
    color: "#0f172a",
  },
  emptyChartPlaceholder: {
    height: 180,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f8fafc",
    borderRadius: 16,
    marginTop: 8,
    borderWidth: 1,
    borderColor: "#e2e8f0",
    borderStyle: "dashed",
    padding: 20,
  },
  emptyChartText: {
    color: "#64748b",
    fontSize: 13,
    fontWeight: "600",
    marginTop: 8,
    textAlign: "center",
  },
  placeholderValue: {
    color: "#64748b",
    fontSize: 14,
    fontWeight: "600",
    marginTop: 8,
  },
  emptyCardContainer: {
    paddingBottom: 40,
  },
});
