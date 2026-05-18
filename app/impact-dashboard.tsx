import React from "react";

import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import MapView, {
  Marker,
} from "react-native-maps";

export default function ImpactDashboard() {

  return (

    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
    >

      {/* HEADER */}

      <Text style={styles.heading}>
        Climate Impact 🌍
      </Text>

      <Text style={styles.subHeading}>

        Real-time environmental
        intelligence and sustainability
        monitoring dashboard.

      </Text>

      {/* MAP */}

      <MapView

        style={styles.map}

        initialRegion={{

          latitude: 12.9716,

          longitude: 77.5946,

          latitudeDelta: 0.5,

          longitudeDelta: 0.5,
        }}
      >

        <Marker

          coordinate={{

            latitude: 12.9716,

            longitude: 77.5946,
          }}

          title="Farm Zone"

          description="Carbon Impact Region"
        />

      </MapView>

      {/* SATELLITE IMAGE */}

      <Text style={styles.sectionTitle}>
        Satellite Intelligence 🛰️
      </Text>

      <Image

        source={{

          uri:
"https://images.unsplash.com/photo-1506744038136-46273834b3fb",
        }}

        style={styles.image}
      />

      {/* IMPACT CARDS */}

      <View style={styles.card}>

        <Text style={styles.cardTitle}>
          CO₂ Reduction
        </Text>

        <Text style={styles.cardValue}>
          62,400 Tons
        </Text>

      </View>

      <View style={styles.card}>

        <Text style={styles.cardTitle}>
          Water Conservation
        </Text>

        <Text style={styles.cardValue}>
          38% Saved
        </Text>

      </View>

      <View style={styles.card}>

        <Text style={styles.cardTitle}>
          Soil Sustainability
        </Text>

        <Text style={styles.cardValue}>
          Excellent 🌱
        </Text>

      </View>

      {/* CLIMATE STATUS */}

      <View style={styles.climateCard}>

        <Text style={styles.climateTitle}>
          AI Climate Status
        </Text>

        <Text style={styles.climateText}>

          Farm region demonstrates
          strong regenerative agriculture
          potential with positive
          environmental impact.

        </Text>

      </View>

      <View style={{ height: 120 }} />

    </ScrollView>
  );
}

const styles = StyleSheet.create({

  container: {

    flex: 1,

    backgroundColor: "#F3F7F4",

    paddingTop: 70,

    paddingHorizontal: 20,
  },

  heading: {

    fontSize: 34,

    fontWeight: "900",

    color: "#063B3B",

    marginBottom: 12,
  },

  subHeading: {

    fontSize: 17,

    lineHeight: 28,

    color: "#4B5563",

    marginBottom: 28,
  },

  map: {

    width: "100%",

    height: 260,

    borderRadius: 30,

    marginBottom: 28,
  },

  sectionTitle: {

    fontSize: 28,

    fontWeight: "800",

    color: "#063B3B",

    marginBottom: 20,
  },

  image: {

    width: "100%",

    height: 240,

    borderRadius: 30,

    marginBottom: 28,
  },

  card: {

    backgroundColor: "#ffffff",

    borderRadius: 26,

    padding: 24,

    marginBottom: 18,

    shadowColor: "#000",

    shadowOpacity: 0.06,

    shadowRadius: 8,

    elevation: 3,
  },

  cardTitle: {

    fontSize: 20,

    fontWeight: "700",

    color: "#6B7280",

    marginBottom: 10,
  },

  cardValue: {

    fontSize: 30,

    fontWeight: "900",

    color: "#16A34A",
  },

  climateCard: {

    backgroundColor: "#063B3B",

    borderRadius: 30,

    padding: 28,

    marginTop: 10,
  },

  climateTitle: {

    color: "#ffffff",

    fontSize: 26,

    fontWeight: "800",

    marginBottom: 18,
  },

  climateText: {

    color: "#D1FAE5",

    fontSize: 17,

    lineHeight: 30,
  },
});