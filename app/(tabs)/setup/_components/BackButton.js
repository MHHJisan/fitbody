import React from "react";
import { View, Image, Text, StyleSheet } from "react-native";

export const BackButton = () => {
  return (
    <View style={styles.backButtonContainer}>
      <Image
        resizeMode="contain"
        source={require("@/assets/images_app/arrowLeft.png")}
        style={styles.backIcon}
        accessibilityLabel="Back button icon"
      />
      <Text style={styles.backText}>Back</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  backButtonContainer: {
    display: "flex",
    marginTop: 50,
    alignItems: "stretch",
    gap: 9,
    flexDirection: "row",
  },
  backIcon: {
    width: 6,
    aspectRatio: 0.55,
  },
  backText: {
    fontFamily: "League Spartan",
    fontSize: 15,
    color: "#E2F163",
    fontWeight: "600",
    textTransform: "capitalize",
  },
});
