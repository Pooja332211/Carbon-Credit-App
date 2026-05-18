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

const API_URL =
  "http://10.221.242.163:8000";

export default function Reports() {

  const [reports, setReports] =
    useState<any[]>([]);

  useEffect(() => {

    fetchReports();

  }, []);

  const fetchReports =
    async () => {

      try {

        const response =
          await fetch(
            `${API_URL}/carbon-history/`
          );

        const data =
          await response.json();

        setReports(data);

      } catch (error) {

        console.log(error);
      }
    };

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
            "https://images.unsplash.com/photo-1497436072909-60f360e1d4b1",
        }}
        style={styles.hero}
      >

        <View
          style={styles.overlay}
        >

          <Text
            style={styles.title}
          >
            Carbon Reports
          </Text>

          <Text
            style={styles.subtitle}
          >
            Sustainability &
            Climate Intelligence
          </Text>

        </View>

      </ImageBackground>

      {reports.map(
        (report, index) => (

          <View
            key={index}
            style={styles.card}
          >

            <View
              style={styles.row}
            >

              <Ionicons
                name="leaf"
                size={32}
                color="#16A34A"
              />

              <Text
                style={
                  styles.crop
                }
              >
                {report.crop_type}
              </Text>

            </View>

            <Text
              style={styles.text}
            >
              State:
              {" "}
              {report.state}
            </Text>

            <Text
              style={styles.text}
            >
              Farm Size:
              {" "}
              {report.farm_size}
            </Text>

            <Text
              style={styles.text}
            >
              Carbon Credits:
              {" "}
              {
                report.carbon_credits
              }
            </Text>

            <Text
              style={styles.text}
            >
              ESG Score:
              {" "}
              {
                report.esg_score
              }
            </Text>

            <Text
              style={styles.text}
            >
              Climate Risk:
              {" "}
              {
                report.climate_risk
              }
            </Text>

            <TouchableOpacity
              style={styles.button}
            >

              <Ionicons
                name="document-text"
                size={22}
                color="#fff"
              />

              <Text
                style={
                  styles.buttonText
                }
              >
                Download Report
              </Text>

            </TouchableOpacity>

          </View>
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

  card: {
    backgroundColor:
      "#ffffff",
    margin: 18,
    padding: 24,
    borderRadius: 28,
    elevation: 4,
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
  },

  crop: {
    fontSize: 24,
    fontWeight: "900",
    marginLeft: 12,
    color: "#063B3B",
  },

  text: {
    fontSize: 16,
    marginTop: 14,
    color: "#374151",
  },

  button: {
    backgroundColor:
      "#16A34A",
    marginTop: 24,
    padding: 18,
    borderRadius: 20,
    flexDirection: "row",
    justifyContent:
      "center",
    alignItems: "center",
  },

  buttonText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "900",
    marginLeft: 10,
  },
});