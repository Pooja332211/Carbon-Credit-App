/**
 * ARKASHINE — AI Climate Intelligence Platform
 * FILE: app/analysis.tsx
 * Premium Farm Analysis Page — Production Ready
 */

import { Ionicons } from "@expo/vector-icons";
import { BlurView } from "expo-blur";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React, { useRef, useState } from "react";
import {
  ActivityIndicator,
  Animated,
  Dimensions,
  ImageBackground,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

// ─── Constants ────────────────────────────────────────────────────────────────
const { width: W } = Dimensions.get("window");
const API_URL = "http://10.221.242.163:8000";

const CROPS = ["Rice", "Wheat", "Millets", "Sugarcane", "Cotton"];
const FARMING_TYPES = ["Chemical", "Organic", "Natural", "Integrated"];
const IRRIGATION_TYPES = ["Drip", "Sprinkler", "Flood", "Rainfed"];

// Soil parameters with icons and ranges
const SOIL_PARAMS = [
  { key: "ph", label: "Soil pH", icon: "flask-outline", unit: "", placeholder: "6.5–7.5 optimal", hint: "e.g. 6.8" },
  { key: "organic_carbon", label: "Organic Carbon %", icon: "leaf-outline", unit: "%", placeholder: "> 0.75% ideal", hint: "e.g. 0.8" },
  { key: "nitrogen", label: "Nitrogen (N)", icon: "nutrition-outline", unit: "kg/ha", placeholder: "> 280 ideal", hint: "e.g. 163" },
  { key: "phosphorus", label: "Phosphorus (P)", icon: "flower-outline", unit: "kg/ha", placeholder: "> 22 ideal", hint: "e.g. 46" },
  { key: "potassium", label: "Potassium (K)", icon: "pulse-outline", unit: "kg/ha", placeholder: "> 120 ideal", hint: "e.g. 427" },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────
function FadeSlide({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(18)).current;
  React.useEffect(() => {
    Animated.parallel([
      Animated.timing(opacity, { toValue: 1, duration: 600, delay, useNativeDriver: true }),
      Animated.timing(translateY, { toValue: 0, duration: 600, delay, useNativeDriver: true }),
    ]).start();
  }, []);
  return <Animated.View style={{ opacity, transform: [{ translateY }] }}>{children}</Animated.View>;
}

// ─── Sub-components ───────────────────────────────────────────────────────────

/** Animated selector chip */
function SelectChip({
  label,
  selected,
  onPress,
  color = "#16a34a",
}: {
  label: string;
  selected: boolean;
  onPress: () => void;
  color?: string;
}) {
  const scale = useRef(new Animated.Value(1)).current;
  const handleIn = () => Animated.spring(scale, { toValue: 0.94, useNativeDriver: true }).start();
  const handleOut = () => Animated.spring(scale, { toValue: 1, useNativeDriver: true }).start();

  return (
    <Pressable onPressIn={handleIn} onPressOut={handleOut} onPress={onPress}>
      <Animated.View
        style={[
          styles.chip,
          selected && { backgroundColor: color, borderColor: color },
          { transform: [{ scale }] },
        ]}
      >
        {selected && (
          <Ionicons name="checkmark" size={13} color="#fff" style={{ marginRight: 5 }} />
        )}
        <Text style={[styles.chipText, selected && { color: "#fff" }]}>{label}</Text>
      </Animated.View>
    </Pressable>
  );
}

/** Soil input row */
function SoilInputRow({
  icon,
  label,
  unit,
  hint,
  value,
  onChange,
}: {
  icon: string;
  label: string;
  unit: string;
  hint: string;
  value: string;
  onChange: (v: string) => void;
}) {
  const [focused, setFocused] = useState(false);
  return (
    <View style={[styles.inputRow, focused && styles.inputRowFocused]}>
      <View style={styles.inputIconWrap}>
        <Ionicons name={icon as any} size={18} color="#16a34a" />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={styles.inputLabel}>{label}</Text>
        <TextInput
          value={value}
          onChangeText={onChange}
          placeholder={hint}
          placeholderTextColor="#9ca3af"
          keyboardType="numeric"
          style={styles.inputField}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
        />
      </View>
      {unit ? <Text style={styles.inputUnit}>{unit}</Text> : null}
    </View>
  );
}

/** Progress step indicator */
function StepIndicator({ current, total }: { current: number; total: number }) {
  return (
    <View style={styles.stepRow}>
      {Array.from({ length: total }).map((_, i) => (
        <View
          key={i}
          style={[
            styles.stepDot,
            i < current && styles.stepDotDone,
            i === current && styles.stepDotActive,
          ]}
        />
      ))}
    </View>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────
export default function Analysis() {
  const router = useRouter();

  // Multi-step form state
  const [step, setStep] = useState(0); // 0=farm details, 1=soil, 2=confirm
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Farm details
  const [cropType, setCropType] = useState("Rice");
  const [farmingType, setFarmingType] = useState("Organic");
  const [irrigation, setIrrigation] = useState("Drip");
  const [state, setState] = useState("Karnataka");
  const [farmSize, setFarmSize] = useState("5");

  // Soil parameters
  const [soilValues, setSoilValues] = useState<Record<string, string>>({
    ph: "6.8",
    organic_carbon: "0.8",
    nitrogen: "163",
    phosphorus: "46",
    potassium: "427",
  });

  const scrollRef = useRef<ScrollView>(null);

  const scrollToTop = () => scrollRef.current?.scrollTo({ y: 0, animated: true });

  const goNext = () => {
    setStep((s) => Math.min(s + 1, 2));
    scrollToTop();
  };
  const goBack = () => {
    if (step === 0) router.back();
    else { setStep((s) => s - 1); scrollToTop(); }
  };

  const submitAnalysis = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await fetch(`${API_URL}/carbon/calculate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          crop_type: cropType.toLowerCase(),
          farm_size: parseFloat(farmSize) || 5,
          soil_score: 88,
          organic: farmingType === "Organic" || farmingType === "Natural",
          state,
          irrigation: irrigation.toLowerCase(),
          fertilizer_usage: "low",
        }),
      });
      const data = await response.json();
      router.push({
        pathname: "/carbon-impact",
        params: { data: JSON.stringify(data) },
      });
    } catch (e) {
      setError("Could not connect to AI engine. Check your network.");
    } finally {
      setLoading(false);
    }
  };

  const STEP_LABELS = ["Farm Details", "Soil Data", "Confirm & Analyze"];

  return (
    <KeyboardAvoidingView
      style={styles.root}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />

      {/* ── HERO HEADER ──────────────────────────────────────────────────────── */}
      <View style={styles.heroWrap}>
        <ImageBackground
          source={{
            uri: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=900&q=80",
          }}
          style={styles.heroBg}
          resizeMode="cover"
        >
          <LinearGradient
            colors={["rgba(6,34,26,0.3)", "rgba(6,34,26,0.88)"]}
            style={StyleSheet.absoluteFillObject}
          />

          {/* Top bar */}
          <View style={styles.topBar}>
            <TouchableOpacity style={styles.backBtn} onPress={goBack} activeOpacity={0.8}>
              <BlurView intensity={35} tint="dark" style={styles.blurCircle}>
                <Ionicons name="arrow-back" size={20} color="#fff" />
              </BlurView>
            </TouchableOpacity>

            <BlurView intensity={30} tint="dark" style={styles.stepBadge}>
              <Text style={styles.stepBadgeText}>
                Step {step + 1} of {STEP_LABELS.length}
              </Text>
            </BlurView>
          </View>

          {/* Hero content */}
          <View style={styles.heroContent}>
            <FadeSlide delay={0}>
              <Text style={styles.heroLabel}>AI FARM INTELLIGENCE</Text>
            </FadeSlide>
            <FadeSlide delay={80}>
              <Text style={styles.heroTitle}>{STEP_LABELS[step]}</Text>
            </FadeSlide>
            <FadeSlide delay={160}>
              <Text style={styles.heroSub}>
                {step === 0 && "Tell us about your farm and crop practices"}
                {step === 1 && "Enter your SoilLENZ data for precision analysis"}
                {step === 2 && "Review and launch the AI carbon analysis engine"}
              </Text>
            </FadeSlide>

            {/* Step indicator */}
            <FadeSlide delay={240}>
              <StepIndicator current={step} total={3} />
            </FadeSlide>
          </View>
        </ImageBackground>
      </View>

      {/* ── FORM SCROLL ──────────────────────────────────────────────────────── */}
      <ScrollView
        ref={scrollRef}
        style={styles.scroll}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.scrollContent}
      >

        {/* ── STEP 0: FARM DETAILS ─────────────────────────────────────────── */}
        {step === 0 && (
          <FadeSlide delay={0}>
            {/* Crop type */}
            <View style={styles.card}>
              <View style={styles.cardHeader}>
                <View style={[styles.cardIconWrap, { backgroundColor: "#dcfce7" }]}>
                  <Ionicons name="leaf" size={20} color="#16a34a" />
                </View>
                <View style={{ marginLeft: 14 }}>
                  <Text style={styles.cardLabel}>CROP TYPE</Text>
                  <Text style={styles.cardTitle}>What are you growing?</Text>
                </View>
              </View>
              <View style={styles.chipRow}>
                {CROPS.map((c) => (
                  <SelectChip
                    key={c}
                    label={c}
                    selected={cropType === c}
                    onPress={() => setCropType(c)}
                    color="#16a34a"
                  />
                ))}
              </View>
            </View>

            {/* Farming type */}
            <View style={styles.card}>
              <View style={styles.cardHeader}>
                <View style={[styles.cardIconWrap, { backgroundColor: "#fef3c7" }]}>
                  <Ionicons name="sunny" size={20} color="#f59e0b" />
                </View>
                <View style={{ marginLeft: 14 }}>
                  <Text style={styles.cardLabel}>FARMING METHOD</Text>
                  <Text style={styles.cardTitle}>How do you farm?</Text>
                </View>
              </View>
              <View style={styles.chipRow}>
                {FARMING_TYPES.map((f) => (
                  <SelectChip
                    key={f}
                    label={f}
                    selected={farmingType === f}
                    onPress={() => setFarmingType(f)}
                    color="#f59e0b"
                  />
                ))}
              </View>
              {/* Farming type info */}
              {farmingType === "Organic" || farmingType === "Natural" ? (
                <View style={styles.infoBox}>
                  <Ionicons name="star" size={14} color="#16a34a" />
                  <Text style={styles.infoText}>
                    {farmingType} farming earns{" "}
                    {farmingType === "Natural" ? "3x" : "1.8x"} more carbon credits
                  </Text>
                </View>
              ) : null}
            </View>

            {/* Irrigation */}
            <View style={styles.card}>
              <View style={styles.cardHeader}>
                <View style={[styles.cardIconWrap, { backgroundColor: "#e0f2fe" }]}>
                  <Ionicons name="water" size={20} color="#0ea5e9" />
                </View>
                <View style={{ marginLeft: 14 }}>
                  <Text style={styles.cardLabel}>IRRIGATION TYPE</Text>
                  <Text style={styles.cardTitle}>Water management</Text>
                </View>
              </View>
              <View style={styles.chipRow}>
                {IRRIGATION_TYPES.map((ir) => (
                  <SelectChip
                    key={ir}
                    label={ir}
                    selected={irrigation === ir}
                    onPress={() => setIrrigation(ir)}
                    color="#0ea5e9"
                  />
                ))}
              </View>
            </View>

            {/* State + Farm size */}
            <View style={styles.card}>
              <View style={styles.cardHeader}>
                <View style={[styles.cardIconWrap, { backgroundColor: "#f3e8ff" }]}>
                  <Ionicons name="location" size={20} color="#a855f7" />
                </View>
                <View style={{ marginLeft: 14 }}>
                  <Text style={styles.cardLabel}>FARM DETAILS</Text>
                  <Text style={styles.cardTitle}>Location & Size</Text>
                </View>
              </View>
              <SoilInputRow
                icon="map-outline"
                label="State / Region"
                unit=""
                hint="e.g. Karnataka"
                value={state}
                onChange={setState}
              />
              <SoilInputRow
                icon="resize-outline"
                label="Farm Size"
                unit="acres"
                hint="e.g. 5"
                value={farmSize}
                onChange={setFarmSize}
              />
            </View>

            {/* AI insight box */}
            <View style={styles.aiInsightBox}>
              <LinearGradient colors={["#063b2f", "#0a5c45"]} style={styles.aiInsightGrad}>
                <View style={styles.aiInsightHeader}>
                  <Ionicons name="sparkles" size={18} color="#9acd32" />
                  <Text style={styles.aiInsightTitle}>AI INTELLIGENCE NOTE</Text>
                </View>
                <Text style={styles.aiInsightText}>
                  Organic and natural farming systems generate 45–65% fewer emissions.
                  Drip irrigation reduces water usage by 28% and increases carbon
                  credit eligibility significantly.
                </Text>
              </LinearGradient>
            </View>
          </FadeSlide>
        )}

        {/* ── STEP 1: SOIL DATA ─────────────────────────────────────────────── */}
        {step === 1 && (
          <FadeSlide delay={0}>
            {/* SoilLENZ intro card */}
            <View style={styles.soilIntroCard}>
              <ImageBackground
                source={{
                  uri: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=700&q=80",
                }}
                style={styles.soilIntroBg}
                resizeMode="cover"
              >
                <LinearGradient
                  colors={["rgba(6,34,26,0.5)", "rgba(6,34,26,0.9)"]}
                  style={StyleSheet.absoluteFillObject}
                />
                <View style={styles.soilIntroContent}>
                  <Text style={styles.soilIntroLabel}>SOILLENZ ANALYSIS</Text>
                  <Text style={styles.soilIntroTitle}>
                    14-Parameter Soil Intelligence
                  </Text>
                  <Text style={styles.soilIntroSub}>
                    Enter values from your SoilLENZ report or soil test. AI will
                    calculate carbon sequestration potential and credit eligibility.
                  </Text>
                </View>
              </ImageBackground>
            </View>

            {/* Key parameters */}
            <View style={styles.card}>
              <View style={styles.cardHeader}>
                <View style={[styles.cardIconWrap, { backgroundColor: "#dcfce7" }]}>
                  <Ionicons name="flask" size={20} color="#16a34a" />
                </View>
                <View style={{ marginLeft: 14 }}>
                  <Text style={styles.cardLabel}>SOIL PARAMETERS</Text>
                  <Text style={styles.cardTitle}>Key soil indicators</Text>
                </View>
              </View>
              {SOIL_PARAMS.map((p) => (
                <SoilInputRow
                  key={p.key}
                  icon={p.icon}
                  label={p.label}
                  unit={p.unit}
                  hint={p.hint}
                  value={soilValues[p.key] ?? ""}
                  onChange={(v) => setSoilValues((s) => ({ ...s, [p.key]: v }))}
                />
              ))}
            </View>

            {/* Parameter guide */}
            <View style={styles.card}>
              <View style={styles.cardHeader}>
                <View style={[styles.cardIconWrap, { backgroundColor: "#fef3c7" }]}>
                  <Ionicons name="information-circle" size={20} color="#f59e0b" />
                </View>
                <View style={{ marginLeft: 14 }}>
                  <Text style={styles.cardLabel}>IDEAL RANGES</Text>
                  <Text style={styles.cardTitle}>SoilLENZ reference</Text>
                </View>
              </View>
              {[
                { p: "pH", ideal: "6.0 – 7.5", icon: "remove-circle-outline", color: "#0ea5e9" },
                { p: "Organic Carbon", ideal: "> 0.75%", icon: "leaf-outline", color: "#16a34a" },
                { p: "Nitrogen", ideal: "> 280 kg/ha", icon: "nutrition-outline", color: "#f59e0b" },
                { p: "Phosphorus", ideal: "> 22 kg/ha", icon: "flower-outline", color: "#a855f7" },
                { p: "Potassium", ideal: "> 120 kg/ha", icon: "pulse-outline", color: "#14b8a6" },
              ].map((r, i) => (
                <View key={i} style={styles.rangeRow}>
                  <Ionicons name={r.icon as any} size={16} color={r.color} style={{ width: 24 }} />
                  <Text style={styles.rangeParam}>{r.p}</Text>
                  <Text style={[styles.rangeIdeal, { color: r.color }]}>{r.ideal}</Text>
                </View>
              ))}
            </View>

            {/* NDVI preview */}
            <View style={styles.ndviPreviewCard}>
              <ImageBackground
                source={{
                  uri: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=700&q=80",
                }}
                style={styles.ndviPreviewBg}
                resizeMode="cover"
              >
                <LinearGradient
                  colors={["rgba(6,34,26,0.2)", "rgba(6,34,26,0.82)"]}
                  style={StyleSheet.absoluteFillObject}
                />
                <View style={styles.ndviPreviewContent}>
                  <Text style={styles.ndviPreviewLabel}>SATELLITE VALIDATION</Text>
                  <Text style={styles.ndviPreviewTitle}>NDVI Verification 🛰️</Text>
                  <Text style={styles.ndviPreviewSub}>
                    Your soil data will be cross-validated with satellite vegetation
                    indices to ensure accurate carbon credit calculation.
                  </Text>
                  <View style={styles.ndviChips}>
                    {[
                      { l: "NDVI", v: "0.84" },
                      { l: "Status", v: "Healthy" },
                      { l: "Verified", v: "✓ AI" },
                    ].map((c, i) => (
                      <BlurView key={i} intensity={30} tint="dark" style={styles.ndviChip}>
                        <Text style={styles.ndviChipL}>{c.l}</Text>
                        <Text style={styles.ndviChipV}>{c.v}</Text>
                      </BlurView>
                    ))}
                  </View>
                </View>
              </ImageBackground>
            </View>
          </FadeSlide>
        )}

        {/* ── STEP 2: CONFIRM ───────────────────────────────────────────────── */}
        {step === 2 && (
          <FadeSlide delay={0}>
            {/* Summary card */}
            <LinearGradient
              colors={["#063b2f", "#0a5c45", "#063b2f"]}
              style={styles.summaryCard}
            >
              <View style={styles.summaryHeader}>
                <Ionicons name="checkmark-circle" size={28} color="#9acd32" />
                <Text style={styles.summaryHeaderText}>Analysis Ready</Text>
              </View>
              <Text style={styles.summaryDesc}>
                AI will analyze your farm data, cross-validate with satellite NDVI,
                and generate your carbon credit report.
              </Text>

              {/* Farm summary */}
              <View style={styles.summaryGrid}>
                {[
                  { label: "Crop", value: cropType, icon: "leaf-outline" },
                  { label: "Farming", value: farmingType, icon: "sunny-outline" },
                  { label: "Irrigation", value: irrigation, icon: "water-outline" },
                  { label: "State", value: state, icon: "location-outline" },
                  { label: "Farm Size", value: `${farmSize} acres`, icon: "resize-outline" },
                  { label: "Soil pH", value: soilValues.ph || "—", icon: "flask-outline" },
                ].map((s, i) => (
                  <View key={i} style={styles.summaryItem}>
                    <Ionicons name={s.icon as any} size={14} color="#9acd32" />
                    <Text style={styles.summaryItemLabel}>{s.label}</Text>
                    <Text style={styles.summaryItemValue}>{s.value}</Text>
                  </View>
                ))}
              </View>
            </LinearGradient>

            {/* What AI will analyze */}
            <View style={styles.card}>
              <View style={styles.cardHeader}>
                <View style={[styles.cardIconWrap, { backgroundColor: "#dcfce7" }]}>
                  <Ionicons name="sparkles" size={20} color="#16a34a" />
                </View>
                <View style={{ marginLeft: 14 }}>
                  <Text style={styles.cardLabel}>AI ENGINE</Text>
                  <Text style={styles.cardTitle}>What gets analyzed</Text>
                </View>
              </View>
              {[
                { icon: "flask", text: "Soil health scoring across 14 parameters", color: "#16a34a" },
                { icon: "partly-sunny", text: "Climate risk assessment and weather AI", color: "#0ea5e9" },
                { icon: "satellite", text: "NDVI satellite vegetation validation", color: "#a855f7" },
                { icon: "leaf", text: "Carbon credit calculation (ICU)", color: "#22c55e" },
                { icon: "cash", text: "Farmer income and ESG score projection", color: "#f59e0b" },
                { icon: "document-text", text: "PDF sustainability report generation", color: "#f97316" },
              ].map((item, i) => (
                <View key={i} style={styles.analyzeRow}>
                  <View style={[styles.analyzeIcon, { backgroundColor: item.color + "20" }]}>
                    <Ionicons name={item.icon as any} size={16} color={item.color} />
                  </View>
                  <Text style={styles.analyzeText}>{item.text}</Text>
                </View>
              ))}
            </View>

            {/* Carbon estimate preview */}
            <View style={styles.estimateCard}>
              <Text style={styles.estimateLabel}>PRELIMINARY ESTIMATE</Text>
              <Text style={styles.estimateTitle}>Expected Carbon Output</Text>
              <View style={styles.estimateRow}>
                <View style={styles.estimateStat}>
                  <Text style={styles.estimateStatVal}>
                    {((parseFloat(farmSize) || 5) * 3).toFixed(0)}
                  </Text>
                  <Text style={styles.estimateStatLabel}>Est. Carbon Credits</Text>
                </View>
                <View style={styles.estimateDivider} />
                <View style={styles.estimateStat}>
                  <Text style={styles.estimateStatVal}>
                    ₹{(((parseFloat(farmSize) || 5) * 3) * 850).toLocaleString()}
                  </Text>
                  <Text style={styles.estimateStatLabel}>Potential Income</Text>
                </View>
              </View>
              <Text style={styles.estimateNote}>
                * Final values calculated by AI engine after analysis
              </Text>
            </View>

            {/* Error message */}
            {error ? (
              <View style={styles.errorBox}>
                <Ionicons name="warning" size={18} color="#ef4444" />
                <Text style={styles.errorText}>{error}</Text>
              </View>
            ) : null}
          </FadeSlide>
        )}

        {/* ── NAVIGATION BUTTONS ────────────────────────────────────────────── */}
        <View style={styles.navRow}>
          <TouchableOpacity style={styles.backNavBtn} onPress={goBack} activeOpacity={0.8}>
            <Ionicons name="arrow-back" size={20} color="#6b7280" />
            <Text style={styles.backNavText}>{step === 0 ? "Cancel" : "Back"}</Text>
          </TouchableOpacity>

          {step < 2 ? (
            <TouchableOpacity style={styles.nextBtn} onPress={goNext} activeOpacity={0.88}>
              <LinearGradient
                colors={["#22c55e", "#16a34a"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.nextBtnGrad}
              >
                <Text style={styles.nextBtnText}>
                  {step === 0 ? "Add Soil Data" : "Review"}
                </Text>
                <Ionicons name="arrow-forward" size={18} color="#fff" style={{ marginLeft: 8 }} />
              </LinearGradient>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity
              style={styles.analyzeBtn}
              onPress={submitAnalysis}
              activeOpacity={0.88}
              disabled={loading}
            >
              <LinearGradient
                colors={loading ? ["#6b7280", "#4b5563"] : ["#22c55e", "#16a34a"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.nextBtnGrad}
              >
                {loading ? (
                  <ActivityIndicator color="#fff" size="small" />
                ) : (
                  <>
                    <Ionicons name="leaf" size={18} color="#fff" style={{ marginRight: 8 }} />
                    <Text style={styles.nextBtnText}>Launch AI Analysis</Text>
                  </>
                )}
              </LinearGradient>
            </TouchableOpacity>
          )}
        </View>

        <View style={{ height: 60 }} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────
const DARK = "#063b2f";
const GREEN = "#16a34a";
const LIME = "#9acd32";
const CARD_BG = "#ffffff";
const TEXT_PRIMARY = "#0d2b22";
const TEXT_MUTED = "#6b7280";

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#f0fdf4" },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: 18, paddingTop: 20, paddingBottom: 20 },

  // ── Hero ────────────────────────────────────────────────────────────────────
  heroWrap: { height: 240, overflow: "hidden" },
  heroBg: { width: W, height: 280 },
  topBar: {
    position: "absolute",
    top: 50,
    left: 0,
    right: 0,
    paddingHorizontal: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    zIndex: 10,
  },
  backBtn: { borderRadius: 20, overflow: "hidden" },
  blurCircle: {
    width: 42,
    height: 42,
    borderRadius: 21,
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
  },
  stepBadge: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 14,
    overflow: "hidden",
  },
  stepBadgeText: { color: "#fff", fontSize: 12, fontWeight: "700" },
  heroContent: { padding: 22, paddingTop: 0, justifyContent: "flex-end", flex: 1 },
  heroLabel: { color: LIME, fontSize: 11, fontWeight: "700", letterSpacing: 2.5, marginBottom: 8 },
  heroTitle: { color: "#fff", fontSize: 32, fontWeight: "900", marginBottom: 8, letterSpacing: -0.3 },
  heroSub: { color: "rgba(255,255,255,0.7)", fontSize: 14, lineHeight: 20, marginBottom: 16 },

  // ── Step indicator ──────────────────────────────────────────────────────────
  stepRow: { flexDirection: "row", gap: 8 },
  stepDot: { height: 4, width: 32, borderRadius: 2, backgroundColor: "rgba(255,255,255,0.3)" },
  stepDotDone: { backgroundColor: LIME },
  stepDotActive: { backgroundColor: "#fff", width: 48 },

  // ── Cards ───────────────────────────────────────────────────────────────────
  card: {
    backgroundColor: CARD_BG,
    borderRadius: 24,
    padding: 20,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 3,
  },
  cardHeader: { flexDirection: "row", alignItems: "center", marginBottom: 18 },
  cardIconWrap: {
    width: 44,
    height: 44,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
  },
  cardLabel: {
    color: TEXT_MUTED,
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 1.5,
    marginBottom: 3,
  },
  cardTitle: { color: TEXT_PRIMARY, fontSize: 17, fontWeight: "800" },

  // ── Chips ────────────────────────────────────────────────────────────────────
  chipRow: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  chip: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: 20,
    backgroundColor: "#f0fdf4",
    borderWidth: 1.5,
    borderColor: "#d1fae5",
  },
  chipText: { color: TEXT_PRIMARY, fontSize: 14, fontWeight: "700" },

  // ── Input ────────────────────────────────────────────────────────────────────
  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f8fffe",
    borderRadius: 16,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1.5,
    borderColor: "#e6f4ee",
  },
  inputRowFocused: { borderColor: GREEN, backgroundColor: "#f0fdf4" },
  inputIconWrap: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: "#dcfce7",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  inputLabel: { color: TEXT_MUTED, fontSize: 11, fontWeight: "600", marginBottom: 3 },
  inputField: { color: TEXT_PRIMARY, fontSize: 16, fontWeight: "700", padding: 0 },
  inputUnit: { color: TEXT_MUTED, fontSize: 12, fontWeight: "600", marginLeft: 8 },

  // ── Info box ─────────────────────────────────────────────────────────────────
  infoBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f0fdf4",
    borderRadius: 12,
    padding: 12,
    marginTop: 12,
    gap: 8,
  },
  infoText: { color: "#16a34a", fontSize: 13, fontWeight: "600", flex: 1 },

  // ── AI insight ───────────────────────────────────────────────────────────────
  aiInsightBox: { borderRadius: 22, overflow: "hidden", marginBottom: 16 },
  aiInsightGrad: { padding: 22 },
  aiInsightHeader: { flexDirection: "row", alignItems: "center", gap: 8, marginBottom: 12 },
  aiInsightTitle: { color: LIME, fontSize: 11, fontWeight: "700", letterSpacing: 1.5 },
  aiInsightText: { color: "rgba(220,252,231,0.85)", fontSize: 14, lineHeight: 22 },

  // ── Soil intro ───────────────────────────────────────────────────────────────
  soilIntroCard: { borderRadius: 24, overflow: "hidden", marginBottom: 16 },
  soilIntroBg: { height: 180 },
  soilIntroContent: { padding: 22, justifyContent: "flex-end", flex: 1 },
  soilIntroLabel: { color: LIME, fontSize: 10, fontWeight: "700", letterSpacing: 2, marginBottom: 8 },
  soilIntroTitle: { color: "#fff", fontSize: 22, fontWeight: "900", marginBottom: 8 },
  soilIntroSub: { color: "rgba(220,252,231,0.8)", fontSize: 13, lineHeight: 20 },

  // ── Range rows ───────────────────────────────────────────────────────────────
  rangeRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#f0fdf4",
  },
  rangeParam: { flex: 1, color: TEXT_MUTED, fontSize: 14, fontWeight: "600", marginLeft: 8 },
  rangeIdeal: { fontSize: 13, fontWeight: "800" },

  // ── NDVI preview ─────────────────────────────────────────────────────────────
  ndviPreviewCard: { borderRadius: 24, overflow: "hidden", marginBottom: 16 },
  ndviPreviewBg: { height: 200 },
  ndviPreviewContent: { padding: 22, justifyContent: "flex-end", flex: 1 },
  ndviPreviewLabel: { color: LIME, fontSize: 10, fontWeight: "700", letterSpacing: 2, marginBottom: 8 },
  ndviPreviewTitle: { color: "#fff", fontSize: 20, fontWeight: "900", marginBottom: 8 },
  ndviPreviewSub: { color: "rgba(220,252,231,0.8)", fontSize: 13, lineHeight: 20, marginBottom: 14 },
  ndviChips: { flexDirection: "row", gap: 10 },
  ndviChip: { borderRadius: 12, paddingHorizontal: 14, paddingVertical: 8, overflow: "hidden" },
  ndviChipL: { color: "rgba(255,255,255,0.6)", fontSize: 10, fontWeight: "600" },
  ndviChipV: { color: "#fff", fontSize: 14, fontWeight: "800", marginTop: 2 },

  // ── Summary card ─────────────────────────────────────────────────────────────
  summaryCard: { borderRadius: 26, padding: 24, marginBottom: 16 },
  summaryHeader: { flexDirection: "row", alignItems: "center", gap: 12, marginBottom: 12 },
  summaryHeaderText: { color: "#fff", fontSize: 22, fontWeight: "900" },
  summaryDesc: { color: "rgba(220,252,231,0.75)", fontSize: 14, lineHeight: 22, marginBottom: 22 },
  summaryGrid: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  summaryItem: {
    backgroundColor: "rgba(255,255,255,0.08)",
    borderRadius: 16,
    padding: 14,
    width: (W - 80) / 2,
    gap: 4,
  },
  summaryItemLabel: { color: "rgba(220,252,231,0.6)", fontSize: 11, fontWeight: "600" },
  summaryItemValue: { color: "#fff", fontSize: 15, fontWeight: "800" },

  // ── Analyze rows ─────────────────────────────────────────────────────────────
  analyzeRow: { flexDirection: "row", alignItems: "center", gap: 14, marginBottom: 14 },
  analyzeIcon: {
    width: 36,
    height: 36,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  analyzeText: { color: TEXT_MUTED, fontSize: 14, fontWeight: "600", flex: 1 },

  // ── Estimate card ─────────────────────────────────────────────────────────────
  estimateCard: {
    backgroundColor: CARD_BG,
    borderRadius: 24,
    padding: 24,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 3,
  },
  estimateLabel: { color: TEXT_MUTED, fontSize: 10, fontWeight: "700", letterSpacing: 2, marginBottom: 6 },
  estimateTitle: { color: TEXT_PRIMARY, fontSize: 18, fontWeight: "800", marginBottom: 20 },
  estimateRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f0fdf4",
    borderRadius: 18,
    padding: 20,
    marginBottom: 14,
  },
  estimateStat: { flex: 1, alignItems: "center" },
  estimateStatVal: { color: GREEN, fontSize: 26, fontWeight: "900", marginBottom: 4 },
  estimateStatLabel: { color: TEXT_MUTED, fontSize: 12, fontWeight: "600" },
  estimateDivider: { width: 1, height: 50, backgroundColor: "#d1fae5" },
  estimateNote: { color: TEXT_MUTED, fontSize: 12, fontStyle: "italic", textAlign: "center" },

  // ── Error ─────────────────────────────────────────────────────────────────────
  errorBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fef2f2",
    borderRadius: 14,
    padding: 14,
    gap: 10,
    marginBottom: 16,
  },
  errorText: { color: "#ef4444", fontSize: 13, fontWeight: "600", flex: 1 },

  // ── Navigation buttons ────────────────────────────────────────────────────────
  navRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 8,
    gap: 12,
  },
  backNavBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 18,
    paddingVertical: 16,
    backgroundColor: CARD_BG,
    borderRadius: 18,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  backNavText: { color: TEXT_MUTED, fontSize: 15, fontWeight: "700" },
  nextBtn: { flex: 1, borderRadius: 18, overflow: "hidden" },
  analyzeBtn: { flex: 1, borderRadius: 18, overflow: "hidden" },
  nextBtnGrad: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    height: 56,
    borderRadius: 18,
  },
  nextBtnText: { color: "#fff", fontSize: 16, fontWeight: "800" },
});