import React from "react";
import { View, Image, Text, StyleSheet } from "react-native";

export const TitleBar = ({ title, subtitle, iconSource }) => {
  return (
    <View style={styles.titleInside}>
      <Image source={iconSource} style={styles.decorativeIcon} />
      <Text style={styles.titleMain}>{title}</Text>
      {subtitle && <Text style={styles.titleSub}>{subtitle}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  titleInside: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  decorativeIcon: {
    width: 18,
    height: 18,
    resizeMode: "contain",
  },
  titleMain: {
    fontSize: 20,
    fontWeight: "bold",
    textAlign: "center",
    flex: 1,
    color: "#E2F163",
  },
});

export default TitleBar;
