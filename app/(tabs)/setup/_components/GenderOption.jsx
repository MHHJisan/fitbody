import React from "react";
import { View, Image, Text, StyleSheet } from "react-native";

export const GenderOption = ({ imageUri, label, isSelected }) => {
  return (
    <View style={styles.genderOptionContainer}>
      <View
        style={[styles.imageContainer, isSelected && styles.selectedContainer]}
      >
        <Image
          resizeMode="contain"
          source={{ uri: imageUri }}
          style={styles.genderIcon}
          accessibilityLabel={`${label} gender icon`}
        />
      </View>
      <Text style={styles.genderLabel}>{label}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  genderOptionContainer: {
    alignItems: "center",
  },
  imageContainer: {
    backgroundColor: "transparent",
    borderRadius: 50,
    width: 162,
    height: 162,
    justifyContent: "center",
    alignItems: "center",
  },
  selectedContainer: {
    borderWidth: 2,
    borderColor: "#FFF",
  },
  genderIcon: {
    width: 53,
    aspectRatio: 0.6,
  },
  genderLabel: {
    color: "#FFF",
    textAlign: "center",
    fontFamily: "Poppins",
    fontSize: 20,
    fontWeight: "700",
    textTransform: "capitalize",
    marginTop: 12,
  },
});
