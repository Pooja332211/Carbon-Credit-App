import React from "react";

import {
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

export default function MenuScreen() {

  const router = useRouter();

  const MENU_ITEMS = [

    {
      title:
        "Carbon Guide",

      subtitle:
        "Learn carbon credit ecosystem and sustainability concepts.",

      icon:
        "book",

      color:
        "#0ea5e9",

      route:
        "/carbon-guide",
    },

    {
      title:
        "Carbon Calculator",

      subtitle:
        "Estimate carbon sequestration and ESG impact.",

      icon:
        "calculator",

      color:
        "#16a34a",

      route:
        "/carbon-calculator",
    },

    {
      title:
        "Certificates",

      subtitle:
        "View sustainability and carbon verification certificates.",

      icon:
        "ribbon",

      color:
        "#f59e0b",

      route:
        "/carbon-certificate",
    },

    {
      title:
        "Community Feedback",

      subtitle:
        "Explore trust reviews and sustainability feedback.",

      icon:
        "chatbubbles",

      color:
        "#8b5cf6",

      route:
        "/community-feedback",
    },

    {
      title:
        "Government Schemes",

      subtitle:
        "Discover climate and agriculture support programs.",

      icon:
        "document-text",

      color:
        "#ef4444",

      route:
        "/schemes",
    },

    {
      title:
        "Reports",

      subtitle:
        "Open sustainability reports and analytics history.",

      icon:
        "folder-open",

      color:
        "#14b8a6",

      route:
        "/reports",
    },

    {
      title:
        "Satellite Intelligence",

      subtitle:
        "NDVI monitoring and vegetation intelligence system.",

      icon:
        "globe",

      color:
        "#22c55e",

      route:
        "/satellite-intelligence",
    },
  ];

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
          ARKASHINE MENU
        </Text>

        <Text style={styles.title}>
          Sustainability Ecosystem
        </Text>

        <Text style={styles.subtitle}>
          Climate-tech tools, educational resources and sustainability systems.
        </Text>

      </LinearGradient>

      {/* MENU */}

      <View style={styles.section}>

        {

          MENU_ITEMS.map(
            (
              item,
              index
            ) => (

              <TouchableOpacity
                key={index}

                style={styles.card}

                onPress={() =>
                  router.push(
                    item.route as any
                  )
                }
              >

                {/* ICON */}

                <View
                  style={[
                    styles.iconBox,

                    {
                      backgroundColor:
                        item.color,
                    },
                  ]}
                >

                  <Ionicons
                    name={
                      item.icon as any
                    }
                    size={28}
                    color="#fff"
                  />

                </View>

                {/* CONTENT */}

                <View style={styles.content}>

                  <Text style={styles.cardTitle}>
                    {item.title}
                  </Text>

                  <Text style={styles.cardText}>
                    {item.subtitle}
                  </Text>

                </View>

                {/* ARROW */}

                <Ionicons
                  name="chevron-forward"
                  size={24}
                  color="#94a3b8"
                />

              </TouchableOpacity>
            ))
        }

      </View>

      {/* AI */}

      <View style={styles.aiCard}>

        <View style={styles.aiTop}>

          <Ionicons
            name="sparkles"
            size={24}
            color="#fff"
          />

          <Text style={styles.aiTitle}>
            AI Sustainability Engine
          </Text>

        </View>

        <Text style={styles.aiText}>
          ARKASHINE integrates AI analysis, NDVI satellite validation,
          ESG intelligence and regenerative agriculture workflows
          into one climate-tech ecosystem.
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

    paddingBottom: 40,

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

  section: {

    marginTop: 30,

    paddingHorizontal: 20,
  },

  card: {

    backgroundColor: "#fff",

    borderRadius: 28,

    padding: 22,

    marginBottom: 20,

    flexDirection: "row",

    alignItems: "center",

    elevation: 4,
  },

  iconBox: {

    width: 60,

    height: 60,

    borderRadius: 18,

    justifyContent: "center",

    alignItems: "center",
  },

  content: {

    flex: 1,

    marginLeft: 18,
  },

  cardTitle: {

    fontSize: 18,

    fontWeight: "900",

    color: "#052e2e",
  },

  cardText: {

    marginTop: 8,

    color: "#64748b",

    lineHeight: 22,

    fontSize: 14,
  },

  aiCard: {

    marginHorizontal: 20,

    marginTop: 12,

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