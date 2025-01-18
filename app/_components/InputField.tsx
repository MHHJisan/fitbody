import React from "react";
import { InputFieldProps } from "../types/AuthTypes";
import { StyleSheet, Text, TextInput, View } from "react-native";

export const InputField: React.FC<InputFieldProps> = ({
  label,
  type,
  value,
  onChange,
  placeholder,
}) => (
  <View style={styles.container}>
    <Text style={styles.label}>{label}</Text>
    <TextInput
      style={styles.input}
      value={value}
      onChangeText={onChange}
      placeholder={placeholder}
      secureTextEntry={type === "password"}
      accessibilityLabel={label}
    />
  </View>
);

const styles = StyleSheet.create({
  container: {
    marginBottom: 19,
    // backgroundColor: "#B3A0FF",
    width: "100%",
  },
  label: {
    fontFamily: "League Spartan",
    color: "#232323",
    marginBottom: 7,
  },
  input: {
    borderRadius: 15,
    borderWidth: 1,
    borderColor: "#fff",
    padding: 16,
    fontSize: 16,
    fontWeight: "400",
  },
});
