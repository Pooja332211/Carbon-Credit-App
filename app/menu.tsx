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
  useRouter,
} from "expo-router";

export default function MenuScreen() {

  const router = useRouter();

  const menuItems = [

    {
      title: "Farm Analysis",
      icon: "analytics",
      route: "/analysis",
      color: "#16A34A",
    },

    {
      title: "AI Assistant",
      icon: "sparkles",
      route: "/assistant",
      color: "#9333EA",
    },

    {
      title: "Satellite Intelligence",
      icon: "earth",
      route:
        "/satellite-intelligence",
      color: "#0EA5E9",
    },

    {
      title: "Carbon Marketplace",
      icon: "cart",
      route: "/marketplace",
      color: "#F59E0B",
    },

    {
      title: "Reports",
      icon: "document-text",
      route: "/reports",
      color: "#F97316",
    },

    {
      title: "Government Schemes",
      icon: "library",
      route: "/schemes",
      color: "#14B8A6",
    },

  ];

  return (

    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={
        false
      }
    >

      <ImageBackground
        source={{
          uri:
            "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
        }}
        style={styles.hero}
      >

        <View
          style={styles.overlay}
        >

          <Text
            style={styles.title}
          >
            ARKASHINE
          </Text>

          <Text
            style={styles.subtitle}
          >
            Climate Intelligence
            Navigation
          </Text>

        </View>

      </ImageBackground>

      <Text style={styles.section}>
        Platform Navigation
      </Text>

      {menuItems.map(
        (item, index) => (

          <TouchableOpacity
            key={index}
            style={styles.card}
            onPress={() =>
              router.push(
                item.route as any
              )
            }
          >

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
                color="#ffffff"
              />

            </View>

            <View
              style={{
                flex: 1,
              }}
            >

              <Text
                style={
                  styles.cardTitle
                }
              >
                {item.title}
              </Text>

              <Text
                style={
                  styles.cardText
                }
              >
                Climate-tech
                intelligence and
                sustainability
                platform access
              </Text>

            </View>

            <Ionicons
              name="chevron-forward"
              size={24}
              color="#9CA3AF"
            />

          </TouchableOpacity>
        )
      )}

    </ScrollView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor:
      "#F3FDF6",
  },

  hero: {
    height: 260,
  },

  overlay: {
    flex: 1,
    backgroundColor:
      "rgba(0,0,0,0.45)",
    justifyContent:
      "center",
    padding: 24,
  },

  title: {
    color: "#ffffff",
    fontSize: 42,
    fontWeight: "900",
  },

  subtitle: {
    color: "#D1FAE5",
    marginTop: 12,
    fontSize: 18,
  },

  section: {
    fontSize: 30,
    fontWeight: "900",
    color: "#063B3B",
    margin: 20,
  },

  card: {
    backgroundColor:
      "#ffffff",
    marginHorizontal: 18,
    marginBottom: 18,
    borderRadius: 28,
    padding: 20,
    flexDirection: "row",
    alignItems: "center",
    elevation: 4,
  },

  iconBox: {
    width: 64,
    height: 64,
    borderRadius: 22,
    justifyContent:
      "center",
    alignItems: "center",
    marginRight: 18,
  },

  cardTitle: {
    fontSize: 20,
    fontWeight: "900",
    color: "#063B3B",
  },

  cardText: {
    color: "#6B7280",
    marginTop: 6,
    lineHeight: 22,
  },
});