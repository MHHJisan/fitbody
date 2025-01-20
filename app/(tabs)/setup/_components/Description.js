import React from "react";
import { View, Text, StyleSheet } from "react-native";

export const Description = () => {
  return (
    <View style={styles.descriptionBox}>
      <Text style={styles.description}>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
        tempor incididunt ut labore et dolore magna aliqua.
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  descriptionBox: {
    width: "100%",
    paddingHorizontal: 41,
    marginTop: 15,
    backgroundColor: "#B3A0FF",
    padding: 20,
    alignItems: "center",
    textAlign: "center",
  },
  description: {
    alignSelf: "stretch",
    marginTop: 14,
    paddingHorizontal: 44,
    paddingVertical: 19,
    fontFamily: "League Spartan",
    fontSize: 14,
    color: "#232323",
    fontWeight: "300",
    textAlign: "center",
    lineHeight: 14,
  },
});
