import React from "react";
import { ButtonProps } from "../types/AuthTypes";
import { StyleSheet, Text, Touchable, TouchableOpacity } from "react-native";

export const Button: React.FC<ButtonProps> = ({ onPress, children }) => (
  <TouchableOpacity
    style={styles.button}
    onPress={onPress}
    accessible={true}
    accessibilityRole="button"
  >
    <Text style={styles.buttonText}>{children}</Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  button: {
    borderRadius: 100,
    borderWidth: 0.5,
    borderColor: "#FFF",
    paddingHorizontal: 18,
    paddingVertical: 12,
    alignItems: "center",
    justifyContent: "center",
    width: "50%",
    height: 50,
    marginTop: 18,
    textAlign: "center",
    color: "#FFFFFF",
  },
  buttonText: {
    color: "#FFF",
    fontFamily: "Poppins",
    fontSize: 18,
    fontWeight: "700",
    textTransform: "capitalize",
  },
});
