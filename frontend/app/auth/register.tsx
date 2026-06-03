import { useRouter } from "expo-router";
import React from "react";
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function RegisterScreen() {
  const router = useRouter();

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.card}>
        <Text style={styles.title}>Create Account</Text>
        <Text style={styles.subtitle}>Register to track your carbon footprint and credits.</Text>

        <TextInput style={styles.input} placeholder="Full Name" />
        <TextInput style={styles.input} placeholder="Email" keyboardType="email-address" autoCapitalize="none" />
        <TextInput style={styles.input} placeholder="Password" secureTextEntry />

        <TouchableOpacity style={styles.button} onPress={() => router.push("/auth/login")}> 
          <Text style={styles.buttonText}>Register</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.push("/auth/login")}> 
          <Text style={styles.link}>Already have an account? Sign in</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f4fff7" },
  card: { margin: 24, padding: 24, borderRadius: 30, backgroundColor: "#ffffff", shadowColor: "#000", shadowOpacity: 0.08, shadowRadius: 20, elevation: 8 },
  title: { fontSize: 32, fontWeight: "900", color: "#063b3b", marginBottom: 10 },
  subtitle: { fontSize: 16, color: "#475569", marginBottom: 24 },
  input: { height: 56, borderRadius: 18, backgroundColor: "#ecfdf5", paddingHorizontal: 18, marginBottom: 16, color: "#0f172a" },
  button: { backgroundColor: "#16a34a", borderRadius: 18, paddingVertical: 16, alignItems: "center" },
  buttonText: { color: "#fff", fontSize: 16, fontWeight: "700" },
  link: { color: "#16a34a", textAlign: "center", marginTop: 18, fontWeight: "700" },
});
