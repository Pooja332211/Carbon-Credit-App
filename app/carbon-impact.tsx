/**
 * ARKASHINE — AI Climate Intelligence Platform
 * FILE: app/(tabs)/dashboard.tsx  (or app/index.tsx / app/dashboard.tsx)
 * Premium Home Dashboard — Production Ready
 */

import { Ionicons } from "@expo/vector-icons";
import { BlurView } from "expo-blur";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React, { useEffect, useRef, useState } from "react";
import {
  Animated,
  Dimensions,
  ImageBackground,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

// ─── Constants ────────────────────────────────────────────────────────────────
const { width: W, height: H } = Dimensions.get("window");
const API_URL = "http://10.221.242.163:8000";

// ─── Ticker messages ──────────────────────────────────────────────────────────
const AI_TICKERS = [
  "🌱  Soil carbon potential detected across 1,820 farms",
  "📡  Satellite NDVI index: Healthy — 0.84",
  "💰  Carbon credit market growing at 18% annually",
  "🌍  630 kg CO₂ sequestration estimated per acre",
  "🧠  AI sustainability engine running climate models",
  "☀️  Climate conditions optimal for regenerative farming",
];

// ─── Helpers ──────────────────────────────────────────────────────────────────
function formatNumber(val: any, prefix = ""): string {
  const n = parseFloat(val);
  if (isNaN(n)) return "—";
  if (n >= 10_000_000) return `${prefix}${(n / 10_000_000).toFixed(1)}Cr`;
  if (n >= 100_000) return `${prefix}${(n / 100_000).toFixed(1)}L`;
  if (n >= 1_000) return `${prefix}${(n / 1_000).toFixed(1)}K`;
  return `${prefix}${n.toFixed(1)}`;
}

// ─── Sub-components ───────────────────────────────────────────────────────────

/** Animated fade-in wrapper */
function FadeSlide({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) {
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(22)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration: 680,
        delay,
        useNativeDriver: true,
      }),
      Animated.timing(translateY, {
        toValue: 0,
        duration: 680,
        delay,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <Animated.View style={{ opacity, transform: [{ translateY }] }}>
      {children}
    </Animated.View>
  );
}

/** Pulsing live dot */
function LiveDot() {
  const scale = useRef(new Animated.Value(1)).current;
  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(scale, { toValue: 1.5, duration: 700, useNativeDriver: true }),
        Animated.timing(scale, { toValue: 1, duration: 700, useNativeDriver: true }),
      ])
    ).start();
  }, []);
  return (
    <Animated.View
      style={[styles.liveDot, { transform: [{ scale }] }]}
    />
  );
}

/** AI ticker strip */
function AITicker() {
  const [idx, setIdx] = useState(0);
  const fadeAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const iv = setInterval(() => {
      Animated.sequence([
        Animated.timing(fadeAnim, { toValue: 0, duration: 350, useNativeDriver: true }),
        Animated.timing(fadeAnim, { toValue: 1, duration: 450, useNativeDriver: true }),
      ]).start();
      setIdx((p) => (p + 1) % AI_TICKERS.length);
    }, 3200);
    return () => clearInterval(iv);
  }, []);

  return (
    <View style={styles.tickerWrap}>
      <LiveDot />
      <Animated.Text style={[styles.tickerText, { opacity: fadeAnim }]} numberOfLines={1}>
        {AI_TICKERS[idx]}
      </Animated.Text>
    </View>
  );
}

/** Stat card */
function StatCard({
  icon,
  iconColor,
  label,
  value,
  sub,
}: {
  icon: string;
  iconColor: string;
  label: string;
  value: string;
  sub?: string;
}) {
  return (
    <View style={styles.statCard}>
      <View style={[styles.statIconWrap, { backgroundColor: iconColor + "22" }]}>
        <Ionicons name={icon as any} size={22} color={iconColor} />
      </View>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
      {sub ? <Text style={styles.statSub}>{sub}</Text> : null}
    </View>
  );
}

/** Quick action pill */
function ActionPill({
  icon,
  label,
  color,
  onPress,
}: {
  icon: string;
  label: string;
  color: string;
  onPress: () => void;
}) {
  const scale = useRef(new Animated.Value(1)).current;
  const handleIn = () =>
    Animated.spring(scale, { toValue: 0.93, useNativeDriver: true }).start();
  const handleOut = () =>
    Animated.spring(scale, { toValue: 1, useNativeDriver: true }).start();

  return (
    <Pressable onPressIn={handleIn} onPressOut={handleOut} onPress={onPress}>
      <Animated.View style={[styles.actionPill, { transform: [{ scale }] }]}>
        <View style={[styles.actionIcon, { backgroundColor: color }]}>
          <Ionicons name={icon as any} size={22} color="#fff" />
        </View>
        <Text style={styles.actionLabel}>{label}</Text>
      </Animated.View>
    </Pressable>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────
export default function Dashboard() {
  const router = useRouter();
  const [summary, setSummary] = useState<any>(null);
  const scrollY = useRef(new Animated.Value(0)).current;

  // Hero parallax
  const heroTranslate = scrollY.interpolate({
    inputRange: [0, 260],
    outputRange: [0, -80],
    extrapolate: "clamp",
  });
  const heroOpacity = scrollY.interpolate({
    inputRange: [0, 200],
    outputRange: [1, 0.6],
    extrapolate: "clamp",
  });

  useEffect(() => {
    fetch(`${API_URL}/analytics-summary/`)
      .then((r) => r.json())
      .then(setSummary)
      .catch(() => setSummary(null));
  }, []);

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />

      <Animated.ScrollView
        style={styles.scroll}
        showsVerticalScrollIndicator={false}
        scrollEventThrottle={16}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: false }
        )}
      >
        {/* ── 1. PREMIUM HERO ──────────────────────────────────────────────── */}
        <View style={styles.heroContainer}>
          <Animated.View
            style={[
              StyleSheet.absoluteFillObject,
              { transform: [{ translateY: heroTranslate }], opacity: heroOpacity },
            ]}
          >
            <ImageBackground
              source={{
                uri: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=1200&q=85",
              }}
              style={styles.heroBg}
              resizeMode="cover"
            />
          </Animated.View>

          {/* Dark gradient overlay */}
          <LinearGradient
            colors={["rgba(6,34,26,0.25)", "rgba(6,34,26,0.55)", "rgba(6,34,26,0.92)"]}
            style={StyleSheet.absoluteFillObject}
          />

          {/* Top bar */}
          <View style={styles.topBar}>
            <TouchableOpacity
              style={styles.menuBtn}
              onPress={() => router.push("/menu" as any)}
              activeOpacity={0.8}
            >
              <BlurView intensity={30} tint="dark" style={styles.blurBtn}>
                <Ionicons name="menu" size={24} color="#fff" />
              </BlurView>
            </TouchableOpacity>

            <BlurView intensity={30} tint="dark" style={styles.badgePill}>
              <LiveDot />
              <Text style={styles.badgeText}>LIVE AI</Text>
            </BlurView>
          </View>

          {/* Hero content */}
          <View style={styles.heroContent}>
            <FadeSlide delay={0}>
              <Text style={styles.arkashineLabel}>ARKASHINE</Text>
            </FadeSlide>

            <FadeSlide delay={120}>
              <Text style={styles.heroTitle}>
                AI Climate{"\n"}Intelligence
              </Text>
            </FadeSlide>

            <FadeSlide delay={240}>
              <Text style={styles.heroTagline}>
                Regenerative Agriculture · Carbon Intelligence · ESG Ecosystem
              </Text>
            </FadeSlide>

            <FadeSlide delay={360}>
              <TouchableOpacity
                style={styles.heroCTA}
                onPress={() => router.push("/analysis" as any)}
                activeOpacity={0.88}
              >
                <LinearGradient
                  colors={["#22c55e", "#16a34a"]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={styles.heroCTAGradient}
                >
                  <Ionicons name="leaf" size={20} color="#fff" style={{ marginRight: 10 }} />
                  <Text style={styles.heroCTAText}>Start Farm Analysis</Text>
                  <Ionicons name="arrow-forward" size={18} color="#fff" style={{ marginLeft: 10 }} />
                </LinearGradient>
              </TouchableOpacity>
            </FadeSlide>
          </View>

          {/* Ticker at hero bottom */}
          <FadeSlide delay={480}>
            <AITicker />
          </FadeSlide>
        </View>

        {/* ── 2. QUICK STATS ───────────────────────────────────────────────── */}
        <FadeSlide delay={100}>
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Platform Intelligence</Text>
              <Text style={styles.sectionSub}>Live from AI Engine</Text>
            </View>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.statsRow}
            >
              <StatCard
                icon="leaf"
                iconColor="#22c55e"
                label="Carbon Credits"
                value={formatNumber(summary?.total_carbon_credits)}
                sub="Verified ICU"
              />
              <StatCard
                icon="earth"
                iconColor="#0ea5e9"
                label="ESG Score"
                value={
                  summary?.average_esg_score
                    ? `${parseFloat(summary.average_esg_score).toFixed(1)}`
                    : "—"
                }
                sub="Avg. Platform"
              />
              <StatCard
                icon="trending-up"
                iconColor="#f59e0b"
                label="Yearly Projection"
                value={formatNumber(summary?.total_yearly_projection, "₹")}
                sub="Estimated"
              />
              <StatCard
                icon="analytics"
                iconColor="#a855f7"
                label="Reports"
                value={summary?.total_reports ?? "—"}
                sub="Total Analyses"
              />
            </ScrollView>
          </View>
        </FadeSlide>

        {/* ── 3. AI OVERVIEW CARD ──────────────────────────────────────────── */}
        <FadeSlide delay={180}>
          <View style={styles.section}>
            <LinearGradient
              colors={["#063b2f", "#0a5c45", "#063b2f"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.aiCard}
            >
              {/* Decorative circle */}
              <View style={styles.aiCircle} />
              <View style={styles.aiCircle2} />

              <View style={styles.aiHeader}>
                <View style={styles.aiIconWrap}>
                  <Ionicons name="sparkles" size={22} color="#9acd32" />
                </View>
                <View style={{ marginLeft: 14, flex: 1 }}>
                  <Text style={styles.aiLabel}>AI SUSTAINABILITY ENGINE</Text>
                  <Text style={styles.aiTitle}>SoilLENZ Intelligence</Text>
                </View>
              </View>

              <Text style={styles.aiDesc}>
                Advanced AI analyzes soil parameters (pH, OC, N, P, K), satellite NDVI
                vegetation indices, local climate models, and farming practices to generate
                precision carbon credit forecasts and sustainability scores.
              </Text>

              {/* Capability pills */}
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                <View style={styles.capabilityRow}>
                  {[
                    { icon: "flask", label: "Soil Analysis" },
                    { icon: "partly-sunny", label: "Climate AI" },
                    { icon: "satellite", label: "NDVI Satellite" },
                    { icon: "leaf", label: "Carbon Credits" },
                  ].map((c, i) => (
                    <View key={i} style={styles.capPill}>
                      <Ionicons name={c.icon as any} size={14} color="#9acd32" />
                      <Text style={styles.capLabel}>{c.label}</Text>
                    </View>
                  ))}
                </View>
              </ScrollView>
            </LinearGradient>
          </View>
        </FadeSlide>

        {/* ── 4. SATELLITE / NDVI PREVIEW ──────────────────────────────────── */}
        <FadeSlide delay={220}>
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Satellite Intelligence</Text>
            <Text style={[styles.sectionSub, { marginBottom: 16 }]}>
              Live NDVI · Vegetation · Climate Monitoring
            </Text>

            <TouchableOpacity
              activeOpacity={0.9}
              onPress={() => router.push("/satellite-intelligence" as any)}
            >
              <View style={styles.satelliteCard}>
                <ImageBackground
                  source={{
                    uri: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=900&q=80",
                  }}
                  style={styles.satelliteImage}
                  resizeMode="cover"
                >
                  <LinearGradient
                    colors={["rgba(6,34,26,0.1)", "rgba(6,34,26,0.75)"]}
                    style={StyleSheet.absoluteFillObject}
                  />

                  {/* Top badge */}
                  <View style={styles.satelliteTopRow}>
                    <BlurView intensity={40} tint="dark" style={styles.satelliteBadge}>
                      <LiveDot />
                      <Text style={styles.satelliteBadgeText}>LIVE MONITORING</Text>
                    </BlurView>
                  </View>

                  {/* Bottom content */}
                  <View style={styles.satelliteBottom}>
                    <Text style={styles.satelliteTitle}>NDVI Vegetation Intelligence 🛰️</Text>
                    <Text style={styles.satelliteDesc}>
                      AI-verified crop health, soil moisture and carbon density tracking
                    </Text>

                    {/* NDVI stats row */}
                    <View style={styles.ndviRow}>
                      {[
                        { label: "NDVI", value: "0.84" },
                        { label: "Moisture", value: "74%" },
                        { label: "Carbon", value: "18.4T" },
                        { label: "Status", value: "Healthy" },
                      ].map((s, i) => (
                        <BlurView key={i} intensity={35} tint="dark" style={styles.ndviChip}>
                          <Text style={styles.ndviChipLabel}>{s.label}</Text>
                          <Text style={styles.ndviChipValue}>{s.value}</Text>
                        </BlurView>
                      ))}
                    </View>

                    {/* CTA */}
                    <TouchableOpacity
                      style={styles.satelliteCTA}
                      onPress={() => router.push("/satellite-intelligence" as any)}
                    >
                      <Text style={styles.satelliteCTAText}>View Satellite Intelligence</Text>
                      <Ionicons name="arrow-forward-circle" size={20} color="#9acd32" />
                    </TouchableOpacity>
                  </View>
                </ImageBackground>
              </View>
            </TouchableOpacity>
          </View>
        </FadeSlide>

        {/* ── 5. SOILENZ REPORT PREVIEW ────────────────────────────────────── */}
        <FadeSlide delay={260}>
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>SoilLENZ Report</Text>
            <Text style={[styles.sectionSub, { marginBottom: 16 }]}>
              14-parameter precision soil intelligence
            </Text>
            <View style={styles.soilCard}>
              {/* Header */}
              <LinearGradient
                colors={["#063b2f", "#0d5c42"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.soilHeader}
              >
                <Text style={styles.soilHeaderTitle}>SOIL HEALTH SCORE</Text>
                <View style={styles.soilScoreRow}>
                  <Text style={styles.soilScore}>58</Text>
                  <Text style={styles.soilScoreMax}>/100</Text>
                </View>
                <Text style={styles.soilScoreLabel}>MODERATE — Improvement Advised</Text>
              </LinearGradient>

              {/* Key parameters */}
              <View style={styles.soilParams}>
                {[
                  { param: "pH", value: "8.10", status: "Alkaline", color: "#ef4444" },
                  { param: "Organic Carbon", value: "0.32%", status: "Low", color: "#f59e0b" },
                  { param: "Nitrogen", value: "163.38", status: "Low", color: "#f59e0b" },
                  { param: "Potassium", value: "427.21", status: "Sufficient", color: "#22c55e" },
                ].map((p, i) => (
                  <View key={i} style={styles.soilParamRow}>
                    <Text style={styles.soilParamName}>{p.param}</Text>
                    <Text style={styles.soilParamValue}>{p.value}</Text>
                    <View style={[styles.soilStatusPill, { backgroundColor: p.color + "22" }]}>
                      <Text style={[styles.soilStatusText, { color: p.color }]}>{p.status}</Text>
                    </View>
                  </View>
                ))}
              </View>

              {/* CTA */}
              <TouchableOpacity
                style={styles.soilCTA}
                onPress={() => router.push("/analysis" as any)}
                activeOpacity={0.88}
              >
                <Text style={styles.soilCTAText}>Run New Soil Analysis</Text>
                <Ionicons name="flask" size={18} color="#fff" />
              </TouchableOpacity>
            </View>
          </View>
        </FadeSlide>

        {/* ── 6. QUICK ACTIONS ──────────────────────────────────────────────── */}
        <FadeSlide delay={300}>
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Quick Actions</Text>
            <View style={styles.actionsGrid}>
              <ActionPill
                icon="analytics"
                label="Farm Analysis"
                color="#16a34a"
                onPress={() => router.push("/analysis" as any)}
              />
              <ActionPill
                icon="document-text"
                label="Reports"
                color="#0ea5e9"
                onPress={() => router.push("/reports" as any)}
              />
              <ActionPill
                icon="cart"
                label="Marketplace"
                color="#f59e0b"
                onPress={() => router.push("/marketplace" as any)}
              />
              <ActionPill
                icon="sparkles"
                label="AI Assistant"
                color="#a855f7"
                onPress={() => router.push("/assistant" as any)}
              />
              <ActionPill
                icon="library"
                label="Gov Schemes"
                color="#14b8a6"
                onPress={() => router.push("/schemes" as any)}
              />
              <ActionPill
                icon="trending-up"
                label="Analytics"
                color="#f97316"
                onPress={() => router.push("/analytics" as any)}
              />
            </View>
          </View>
        </FadeSlide>

        {/* ── 7. CARBON JOURNEY BANNER ─────────────────────────────────────── */}
        <FadeSlide delay={340}>
          <View style={[styles.section, { marginBottom: 0 }]}>
            <ImageBackground
              source={{
                uri: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=900&q=80",
              }}
              style={styles.journeyCard}
              borderRadius={28}
            >
              <LinearGradient
                colors={["rgba(6,34,26,0.55)", "rgba(6,34,26,0.90)"]}
                style={[StyleSheet.absoluteFillObject, { borderRadius: 28 }]}
              />
              <View style={styles.journeyContent}>
                <Text style={styles.journeyLabel}>YOUR CARBON JOURNEY</Text>
                <Text style={styles.journeyTitle}>
                  Earn Income from{"\n"}Sustainable Farming 🌱
                </Text>
                <Text style={styles.journeyDesc}>
                  Every verified sustainable practice you follow generates carbon credits worth
                  ₹700–₹1,200 per credit on India's growing ESG marketplace.
                </Text>
                <View style={styles.journeyStats}>
                  {[
                    { v: "630 kg", l: "CO₂/Acre/Year" },
                    { v: "₹1,800", l: "Max/Acre Income" },
                    { v: "94%", l: "AI Verified" },
                  ].map((s, i) => (
                    <View key={i} style={styles.journeyStat}>
                      <Text style={styles.journeyStatVal}>{s.v}</Text>
                      <Text style={styles.journeyStatLabel}>{s.l}</Text>
                    </View>
                  ))}
                </View>
                <TouchableOpacity
                  style={styles.journeyCTA}
                  onPress={() => router.push("/analysis" as any)}
                >
                  <Text style={styles.journeyCTAText}>Start Earning Now</Text>
                  <Ionicons name="arrow-forward" size={18} color="#063b2f" />
                </TouchableOpacity>
              </View>
            </ImageBackground>
          </View>
        </FadeSlide>

        {/* ── 8. FOOTER BANNER ──────────────────────────────────────────────── */}
        <FadeSlide delay={380}>
          <LinearGradient
            colors={["#021a12", "#063b2f", "#021a12"]}
            style={styles.footer}
          >
            <Text style={styles.footerBrand}>ARKASHINE</Text>
            <Text style={styles.footerTagline}>
              Restoring Land. Rewarding Farmers. 🌱
            </Text>
            <Text style={styles.footerSub}>
              AI Climate Intelligence · SoilLENZ · Carbon Credits · ESG Platform
            </Text>
            <View style={styles.footerMetrics}>
              {[
                { v: "18.4T", l: "CO₂ Removed" },
                { v: "1,820", l: "Farmers" },
                { v: "94%", l: "AI Score" },
              ].map((m, i) => (
                <View key={i} style={styles.footerMetric}>
                  <Text style={styles.footerMetricVal}>{m.v}</Text>
                  <Text style={styles.footerMetricLabel}>{m.l}</Text>
                </View>
              ))}
            </View>
          </LinearGradient>
        </FadeSlide>

        <View style={{ height: 40 }} />
      </Animated.ScrollView>
    </View>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────
const DARK = "#063b2f";
const GREEN = "#16a34a";
const LIME = "#9acd32";
const CARD_BG = "#ffffff";
const TEXT_PRIMARY = "#0d2b22";
const TEXT_MUTED = "#6b7280";
const RADIUS = 28;

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#f0fdf4" },
  scroll: { flex: 1 },

  // ── Hero ────────────────────────────────────────────────────────────────────
  heroContainer: {
    height: H * 0.62,
    overflow: "hidden",
    justifyContent: "flex-end",
  },
  heroBg: {
    width: W,
    height: H * 0.68,
  },
  topBar: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    paddingTop: 56,
    paddingHorizontal: 22,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    zIndex: 10,
  },
  menuBtn: { borderRadius: 16, overflow: "hidden" },
  blurBtn: {
    width: 48,
    height: 48,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
  },
  badgePill: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    overflow: "hidden",
    gap: 6,
  },
  badgeText: { color: "#fff", fontSize: 12, fontWeight: "700", letterSpacing: 1.2 },

  heroContent: { paddingHorizontal: 24, paddingBottom: 14 },
  arkashineLabel: {
    color: LIME,
    fontSize: 13,
    fontWeight: "800",
    letterSpacing: 4,
    marginBottom: 10,
  },
  heroTitle: {
    color: "#ffffff",
    fontSize: 46,
    fontWeight: "900",
    lineHeight: 52,
    marginBottom: 14,
    letterSpacing: -0.5,
  },
  heroTagline: {
    color: "rgba(255,255,255,0.75)",
    fontSize: 14,
    lineHeight: 22,
    marginBottom: 26,
    letterSpacing: 0.3,
  },
  heroCTA: { borderRadius: 20, overflow: "hidden", alignSelf: "flex-start" },
  heroCTAGradient: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 24,
    paddingVertical: 16,
    borderRadius: 20,
  },
  heroCTAText: { color: "#fff", fontSize: 17, fontWeight: "800" },

  // ── Ticker ──────────────────────────────────────────────────────────────────
  tickerWrap: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: 20,
    marginBottom: 18,
    backgroundColor: "rgba(0,0,0,0.35)",
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 10,
    gap: 10,
  },
  liveDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: LIME },
  tickerText: { color: "rgba(255,255,255,0.9)", fontSize: 13, flex: 1, fontWeight: "500" },

  // ── Section ─────────────────────────────────────────────────────────────────
  section: { marginHorizontal: 20, marginTop: 28 },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "baseline",
    marginBottom: 16,
  },
  sectionTitle: { color: TEXT_PRIMARY, fontSize: 22, fontWeight: "800" },
  sectionSub: { color: TEXT_MUTED, fontSize: 13 },

  // ── Stat Cards ──────────────────────────────────────────────────────────────
  statsRow: { gap: 12, paddingRight: 4 },
  statCard: {
    width: 150,
    backgroundColor: CARD_BG,
    borderRadius: 24,
    padding: 20,
    shadowColor: "#000",
    shadowOpacity: 0.07,
    shadowRadius: 12,
    elevation: 4,
  },
  statIconWrap: {
    width: 42,
    height: 42,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 14,
  },
  statValue: { color: TEXT_PRIMARY, fontSize: 26, fontWeight: "900", marginBottom: 4 },
  statLabel: { color: TEXT_MUTED, fontSize: 13, fontWeight: "600" },
  statSub: { color: LIME, fontSize: 11, fontWeight: "700", marginTop: 4 },

  // ── AI Card ─────────────────────────────────────────────────────────────────
  aiCard: { borderRadius: RADIUS, padding: 26, overflow: "hidden" },
  aiCircle: {
    position: "absolute",
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: "rgba(154,205,50,0.06)",
    top: -60,
    right: -60,
  },
  aiCircle2: {
    position: "absolute",
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: "rgba(34,197,94,0.05)",
    bottom: 20,
    left: -30,
  },
  aiHeader: { flexDirection: "row", alignItems: "center", marginBottom: 16 },
  aiIconWrap: {
    width: 46,
    height: 46,
    borderRadius: 15,
    backgroundColor: "rgba(154,205,50,0.15)",
    justifyContent: "center",
    alignItems: "center",
  },
  aiLabel: { color: LIME, fontSize: 11, fontWeight: "700", letterSpacing: 1.5, marginBottom: 4 },
  aiTitle: { color: "#fff", fontSize: 20, fontWeight: "900" },
  aiDesc: { color: "rgba(220,252,231,0.85)", fontSize: 15, lineHeight: 24, marginBottom: 20 },
  capabilityRow: { flexDirection: "row", gap: 10 },
  capPill: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(154,205,50,0.12)",
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 8,
    gap: 6,
    borderWidth: 1,
    borderColor: "rgba(154,205,50,0.2)",
  },
  capLabel: { color: LIME, fontSize: 12, fontWeight: "700" },

  // ── Satellite ────────────────────────────────────────────────────────────────
  satelliteCard: {
    borderRadius: RADIUS,
    overflow: "hidden",
    height: 380,
  },
  satelliteImage: { flex: 1, justifyContent: "space-between" },
  satelliteTopRow: { padding: 18 },
  satelliteBadge: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 14,
    overflow: "hidden",
    gap: 6,
    alignSelf: "flex-start",
  },
  satelliteBadgeText: { color: "#fff", fontSize: 11, fontWeight: "700", letterSpacing: 1 },
  satelliteBottom: { padding: 22 },
  satelliteTitle: { color: "#fff", fontSize: 22, fontWeight: "900", marginBottom: 8 },
  satelliteDesc: {
    color: "rgba(220,252,231,0.8)",
    fontSize: 14,
    lineHeight: 22,
    marginBottom: 18,
  },
  ndviRow: { flexDirection: "row", gap: 8, marginBottom: 20, flexWrap: "wrap" },
  ndviChip: {
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
    overflow: "hidden",
    alignItems: "center",
  },
  ndviChipLabel: { color: "rgba(255,255,255,0.65)", fontSize: 10, fontWeight: "600" },
  ndviChipValue: { color: "#fff", fontSize: 15, fontWeight: "800", marginTop: 2 },
  satelliteCTA: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "rgba(255,255,255,0.1)",
    borderRadius: 16,
    paddingHorizontal: 18,
    paddingVertical: 14,
  },
  satelliteCTAText: { color: LIME, fontSize: 15, fontWeight: "800" },

  // ── SoilLENZ Card ───────────────────────────────────────────────────────────
  soilCard: {
    backgroundColor: CARD_BG,
    borderRadius: RADIUS,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 14,
    elevation: 5,
  },
  soilHeader: { padding: 24 },
  soilHeaderTitle: { color: LIME, fontSize: 11, fontWeight: "700", letterSpacing: 2, marginBottom: 10 },
  soilScoreRow: { flexDirection: "row", alignItems: "baseline", marginBottom: 6 },
  soilScore: { color: "#fff", fontSize: 62, fontWeight: "900" },
  soilScoreMax: { color: "rgba(255,255,255,0.5)", fontSize: 24, fontWeight: "700", marginLeft: 4 },
  soilScoreLabel: { color: "rgba(255,255,255,0.7)", fontSize: 13 },
  soilParams: { padding: 20 },
  soilParamRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#f0fdf4",
  },
  soilParamName: { flex: 1, color: TEXT_MUTED, fontSize: 14, fontWeight: "600" },
  soilParamValue: { color: TEXT_PRIMARY, fontSize: 15, fontWeight: "800", marginRight: 12 },
  soilStatusPill: { borderRadius: 20, paddingHorizontal: 12, paddingVertical: 5 },
  soilStatusText: { fontSize: 12, fontWeight: "700" },
  soilCTA: {
    margin: 20,
    marginTop: 4,
    backgroundColor: GREEN,
    borderRadius: 18,
    height: 56,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
  },
  soilCTAText: { color: "#fff", fontSize: 16, fontWeight: "800" },

  // ── Quick Actions ────────────────────────────────────────────────────────────
  actionsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  actionPill: {
    backgroundColor: CARD_BG,
    borderRadius: 20,
    padding: 16,
    alignItems: "center",
    width: (W - 64) / 3,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 3,
  },
  actionIcon: {
    width: 48,
    height: 48,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },
  actionLabel: { color: TEXT_PRIMARY, fontSize: 12, fontWeight: "700", textAlign: "center" },

  // ── Carbon Journey ───────────────────────────────────────────────────────────
  journeyCard: { minHeight: 280, overflow: "hidden", borderRadius: 28 },
  journeyContent: { padding: 28 },
  journeyLabel: { color: LIME, fontSize: 11, fontWeight: "700", letterSpacing: 2, marginBottom: 12 },
  journeyTitle: { color: "#fff", fontSize: 30, fontWeight: "900", lineHeight: 36, marginBottom: 14 },
  journeyDesc: {
    color: "rgba(220,252,231,0.8)",
    fontSize: 14,
    lineHeight: 22,
    marginBottom: 24,
  },
  journeyStats: { flexDirection: "row", gap: 20, marginBottom: 24 },
  journeyStat: {},
  journeyStatVal: { color: "#fff", fontSize: 20, fontWeight: "900" },
  journeyStatLabel: { color: "rgba(255,255,255,0.6)", fontSize: 11, marginTop: 3 },
  journeyCTA: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    backgroundColor: LIME,
    alignSelf: "flex-start",
    paddingHorizontal: 22,
    paddingVertical: 14,
    borderRadius: 18,
  },
  journeyCTAText: { color: "#063b2f", fontSize: 15, fontWeight: "900" },

  // ── Footer ───────────────────────────────────────────────────────────────────
  footer: {
    marginTop: 32,
    borderTopLeftRadius: 36,
    borderTopRightRadius: 36,
    padding: 32,
    paddingBottom: 48,
  },
  footerBrand: { color: LIME, fontSize: 13, fontWeight: "800", letterSpacing: 4, marginBottom: 12 },
  footerTagline: { color: "#fff", fontSize: 26, fontWeight: "900", lineHeight: 32, marginBottom: 10 },
  footerSub: { color: "rgba(220,252,231,0.6)", fontSize: 13, lineHeight: 22, marginBottom: 28 },
  footerMetrics: { flexDirection: "row", justifyContent: "space-between" },
  footerMetric: {},
  footerMetricVal: { color: LIME, fontSize: 26, fontWeight: "900", marginBottom: 4 },
  footerMetricLabel: { color: "rgba(220,252,231,0.7)", fontSize: 12 },
});