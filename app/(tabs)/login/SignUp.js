import { InputField } from "@/app/_components/InputField";
import React, { useState } from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import TitleBar from "./_component/TitleBar";
import { Button } from "@/app/_components/Button";

import { useNavigation } from "@react-navigation/native";
export default function SignUpScreen() {
  const navigation = useNavigation();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const socialIcons = [
    { source: require("@/assets/images_app/Google Icon.png") },
    { source: require("@/assets/images_app/fbIcon.png") },
    { source: require("@/assets/images_app/Fingerprint Icon.png") },
  ];
  return (
    <ScrollView>
      <View style={styles.container}>
        <View style={styles.titleSection}>
          <TitleBar
            title="Create Account"
            iconSource={require("./../../../assets/images_app/arrowLeft.png")}
          />
          {/* <View style={styles.titleInside}>
            <Image
              source={require("./../../../assets/images_app/arrowLeft.png")}
              style={styles.decorativeIcon}
            />
            <Text style={styles.titleMain}>Create Account</Text>
          </View> */}
          {/* <
            title="Forgotten Password"
            iconSource={require("./../../../assets/images_app/arrowLeft.png")}
          /> */}

          <Text style={styles.titleSub}>let's start</Text>
        </View>

        <View style={styles.formContainer}>
          <InputField
            label="Full Name"
            value={formData.fullName}
            placeholder="example@example.com"
            onChange={(value) => setFormData({ ...formData, fullName: value })}
          />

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

        <Text style={styles.terms}>
          By continuing, you agree to Terms of Use and Privacy Policy.
        </Text>

        <Button
          onPress={() => {
            navigation.navigate("forgottenPassword");
          }}
        >
          Sign Up
        </Button>

        <Text style={styles.divider}>or sign up with</Text>

        <View style={styles.socialIconsContainer}>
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

        <TouchableOpacity>
          <Text style={styles.loginLink}>Already have an account? Log in</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 20,
    backgroundColor: "#232323",
    maxWidth: 480,
    width: "100%",
    paddingTop: 9,
    paddingBottom: 37,
    alignItems: "center",
  },
  titleSection: {
    marginTop: 35,
    marginLeft: 35,
    // width: 242,
    width: "100%",
    alignItems: "center",
    padding: 25,
  },
  titleInside: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
    position: "relative",
  },

  //   decorativeIcon: {
  //     width: 6,
  //     aspectRatio: 0.55,
  //     marginTop: 52,
  //     marginRight: 10,
  //   },
  decorativeIcon: {
    width: 6, // Width of the icon
    // Height of the icon
    aspectRatio: 0.55,
    position: "absolute", // Place the icon absolutely
    left: 0, // Align the icon to the left edge of the container
  },
  titleMain: {
    color: "#E2F163",
    fontFamily: "Poppins",
    fontSize: 20,
    fontWeight: "700",
    textAlign: "center",
  },
  titleSub: {
    color: "#FFF",
    fontFamily: "Poppins",
    fontSize: 20,
    fontWeight: "700",
    textAlign: "center",
    marginTop: 29,
  },
  formContainer: {
    backgroundColor: "#B3A0FF",
    width: "100%",
    padding: 41,
    marginTop: 35,
  },
  terms: {
    color: "rgba(57, 23, 19, 1)",
    fontSize: 13,
    fontFamily: "League Spartan",
    fontWeight: "300",
    textAlign: "center",
    marginTop: 26,
    width: 273,
    color: "red",
  },
  signUpButton: {
    borderRadius: 100,
    borderWidth: 0.5,
    borderColor: "#FFF",
    padding: 13,
    width: 179,
    marginTop: 25,
  },
  signUpButtonText: {
    color: "#FFF",
    fontFamily: "League Poppins",
    fontSize: 18,
    fontWeight: "700",
    textAlign: "center",
    textTransform: "capitalize",
  },
  divider: {
    color: "#FFF",
    textAlign: "center",
    fontFamily: "League Spartan",
    fontSize: 14,
    fontWeight: "300",
    marginTop: 19,
  },
  socialIconsContainer: {
    flexDirection: "row",
    marginTop: 15,
    width: 134,
    justifyContent: "space-between",
  },
  loginLink: {
    color: "#E2F163",
    textAlign: "center",
    fontFamily: "League Spartan",
    fontSize: 14,
    fontWeight: "300",
    marginTop: 23,
  },
});
