import React from "react";

import {
  Alert,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import * as Sharing from "expo-sharing";

import * as Linking from "expo-linking";

import {
  API_BASE_URL,
} from "../services/api";

export default function CarbonCertificate() {

  const downloadPDF = async () => {

    try {

      const url =
`${API_BASE_URL}/pdf-report/`;

      await Linking.openURL(url);

    } catch (error) {

      Alert.alert(
        "Error",
        "Unable to download report"
      );
    }
  };

  const shareCertificate = async () => {

    try {

      const url =
`${API_BASE_URL}/pdf-report/`;

      await Sharing.shareAsync(url);

    } catch (error) {

      Alert.alert(
        "Error",
        "Unable to share report"
      );
    }
  };

  return (

    <View style={styles.container}>

      <Text style={styles.title}>
        ESG Carbon Certificate 🌱
      </Text>

      <Text style={styles.description}>

        Download and share your
        AI-generated sustainability
        certification report.

      </Text>

      {/* DOWNLOAD */}

      <TouchableOpacity

        style={styles.downloadButton}

        onPress={downloadPDF}
      >

        <Text style={styles.buttonText}>
          Download PDF
        </Text>

      </TouchableOpacity>

      {/* SHARE */}

      <TouchableOpacity

        style={styles.shareButton}

        onPress={shareCertificate}
      >

        <Text style={styles.buttonText}>
          Share Certificate
        </Text>

      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {

    flex: 1,

    backgroundColor: "#F3F7F4",

    paddingTop: 100,

    paddingHorizontal: 24,
  },

  title: {

    fontSize: 34,

    fontWeight: "900",

    color: "#063B3B",

    marginBottom: 20,
  },

  description: {

    fontSize: 18,

    lineHeight: 30,

    color: "#4B5563",

    marginBottom: 40,
  },

  downloadButton: {

    backgroundColor: "#16A34A",

    paddingVertical: 20,

    borderRadius: 22,

    alignItems: "center",

    marginBottom: 20,
  },

  shareButton: {

    backgroundColor: "#063B3B",

    paddingVertical: 20,

    borderRadius: 22,

    alignItems: "center",
  },

  buttonText: {

    color: "#ffffff",

    fontSize: 18,

    fontWeight: "800",
  },
});