import React from "react";
import { SafeAreaView, Text, StyleSheet } from "react-native";

export default function MainApp() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.text}>Welcome to the Main App!</Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "white",
  },
  text: {
    fontSize: 24,
    fontWeight: "bold",
    color: "black",
  },
});
