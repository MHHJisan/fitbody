import React, { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import TitleBar from "./_component/TitleBar";
import { InputField } from "@/app/_components/InputField";
import { Button } from "@/app/_components/Button";

export default function SetPassword({ navigation }) {
  const [formData, setFormData] = useState({
    password: "",
    confirmPassword: "",
  });

  const handleSubmit = () => {
    const { password, confirmPassword } = formData;

    // Simple validation for password matching
    if (password === "" || confirmPassword === "") {
      Alert.alert("Error", "Please fill in both fields.");
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert("Error", "Passwords do not match.");
      return;
    }

    // Submit password reset logic here
    console.log("Password successfully reset!");
  };
  return (
    <View style={styles.container}>
      <TitleBar
        title="Set Password"
        iconSource={require("./../../../assets/images_app/arrowLeft.png")}
      />
      <Text style={styles.mainTitle}>Forgot Password?</Text>

      <Text style={styles.description}>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
        tempor incididunt ut labore et dolore magna aliqua.
      </Text>

      <View style={styles.form}>
        <InputField
          label="Password"
          value={formData.password}
          placeholder="*************"
          type="password"
          onChange={(value) => setFormData({ ...formData, password: value })}
        />
        <InputField
          label="Confirm Password"
          value={formData.confirmPassword}
          placeholder="*************"
          type="password"
          onChange={(value) =>
            setFormData({ ...formData, confirmPassword: value })
          }
        />
      </View>
      {/* <CustomButton
        text="Reset Password"
        onPress={() => console.log("Sign Up Pressed!")}
        style={styles.signUpButton}
        textStyle={styles.signUpButtonText}
          />
           */}
      <Button onPress={() => navigation.navigate("setFingerPrint")}>
        Reset Password
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#FFF",
    backgroundColor: "#232323",
    maxWidth: 480,
    width: "100%",
    paddingTop: 50,
    paddingBottom: 307,
    alignItems: "center",
  },
  mainTitle: {
    color: "#FFF",
    fontFamily: "Poppins",
    fontSize: 20,
    fontWeight: "700",
    textTransform: "capitalize",
    marginTop: 107,
  },
  description: {
    color: "#FFF",
    textAlign: "center",
    fontFamily: "League Spartan",
    fontSize: 14,
    fontWeight: "300",
    lineHeight: 14,
    marginTop: 25,
    marginBottom: 37,
  },
  form: {
    width: "100%",
    paddingHorizontal: 41,
    marginTop: 31,
    backgroundColor: "#B3A0FF",
    padding: 20,
  },
});
