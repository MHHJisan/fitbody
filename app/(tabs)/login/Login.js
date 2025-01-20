import { Button } from "@/app/_components/Button";
import { InputField } from "@/app/_components/InputField";
import React, { useState } from "react";
import { Image, StyleSheet, Text, View } from "react-native";
import { useNavigation } from "@react-navigation/native";
import TitleBar from "./_component/TitleBar";

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState();

  const socialIcons = [
    { source: require("@/assets/images_app/Google Icon.png") },
    { source: require("@/assets/images_app/fbIcon.png") },
    { source: require("@/assets/images_app/Fingerprint Icon.png") },
  ];

  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TitleBar
          title="Log In"
          iconSource={require("./../../../assets/images_app/arrowLeft.png")}
        />
      </View>
      <Text style={styles.welcomeTitle}>Welcome</Text>
      <Text style={styles.welcomeText}>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
        tempor incididunt ut labore et dolore magna aliqua.
      </Text>

      <View style={styles.form}>
        <InputField
          label="Username or Email"
          type="email"
          value={email}
          onChange={setEmail}
          placeholder="example@example.com"
        />

        <InputField
          label="Password"
          type="password"
          value={password}
          onChange={setPassword}
          placeholder="Enter your password"
        />
        <Text style={styles.forgotPassword}>Forgot Password</Text>
      </View>

      <Button
        onPress={() => {
          console.log("Navigation object: ", navigation);
          navigation.navigate("signUpScreen");
        }}
      >
        Log In
      </Button>
      <Text style={styles.divider}>or sign up with</Text>

      <View style={styles.socialIcons}>
        {socialIcons.map((icon, index) => (
          <Image
            key={index}
            resizeMode="contain"
            source={icon.source}
            style={styles.icon}
            accessible={true}
            accessibilityLabel={icon.alt}
          />
        ))}
      </View>
      <Text style={styles.signupText}>Don't have an account? Sign Up</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 20,
    backgroundColor: "#232323",
    maxWidth: 480,
    width: "100%",
    height: "100%",
    paddingTop: 9,
    paddingBottom: 47,
    alignItems: "center",
    justifyContent: "space-between", // Ensure even spacing between elements
  },
  header: {
    color: "#e2f163",
    fontFamily: "Poppings",
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 20,
    marginTop: 50,
  },
  welcomeTitle: {
    color: "#fff",
    fontFamily: "Poppins",
    fontSize: 16,
    fontWeight: "700",
    marginTop: 14,
  },
  welcomeText: {
    color: "#fff",
    textAlign: "center",
    fontFamily: "League Spartan",
    fontSize: 12,
    fontWeight: "300",
    lineHeight: 12,
    marginTop: 10,
    paddingHorizontal: 10,
  },
  form: {
    width: "100%",
    paddingHorizontal: 41,
    marginTop: 31,
    backgroundColor: "#B3A0FF",
    padding: 10,
  },
  forgotPassword: {
    textAlign: "right",
    color: "#232323",
    fontSize: 12,
    marginTop: 12,
  },
  divider: {
    color: "#FFF",
    textAlign: "center",
    fontFamily: "League Spartan",
    fontSize: 12,
    fontWeight: "300",
    marginTop: 12,
  },
  socialIcons: {
    flexDirection: "row",
    gap: 12,
    marginTop: 6,
  },
  signupText: {
    color: "#E2F163",
    textAlign: "center",
    fontFamily: "League Spartan",
    fontSize: 14,
    fontWeight: "300",
    marginTop: 35,
    marginBottom: 22,
  },
});
