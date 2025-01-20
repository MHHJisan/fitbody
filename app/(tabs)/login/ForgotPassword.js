import React, { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import TitleBar from "./_component/TitleBar";
import { InputField } from "@/app/_components/InputField";
import { Button } from "@/app/_components/Button";
import { useNavigation } from "expo-router";

export default function ForgotPassword() {
  const navigation = useNavigation();

  const [email, setEmail] = useState("");
  return (
    <View style={styles.container}>
      <TitleBar
        title="Forgotten Password"
        iconSource={require("./../../../assets/images_app/arrowLeft.png")}
      />
      <Text style={styles.mainTitle}>Forgot Password?</Text>

      <Text style={styles.description}>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
        tempor incididunt ut labore et dolore magna aliqua.
      </Text>

      <View style={styles.form}>
        <InputField
          label="Enter your email address"
          value={email}
          placeholder="example@example.com"
          onChange={setEmail}
        />
      </View>
      {/* <CustomButton
        text="Continue"
        onPress={() => console.log("Sign Up Pressed!")}
        style={styles.signUpButton}
        textStyle={styles.signUpButtonText}
      /> */}
      <Button onPress={() => navigation.navigate("setPassword")}>
        Continue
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
