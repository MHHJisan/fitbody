import { Button } from "@/app/_components/Button";
import React from "react";
import {
  Image,
  ImageBackground,
  Pressable,
  StyleSheet,
  View,
  Text,
} from "react-native";

export default function Onboarding2d({ navigation }) {
  return (
    <ImageBackground
      source={require("../../../assets/images_app/2d_background.png")}
      resizeMode="cover"
      style={styles.backgroundImage}
    >
      <View style={styles.content}>
        <View style={styles.titleContainer}>
          <Image
            resizeMode="contain"
            source={require("../../../assets/images_app/community_2d.png")}
            style={styles.titleIcon}
          />
          <View style={styles.titleTextContainer}>
            <Text style={styles.titleText}>
              Start Your Journey Towards A more Active Lifestyle
            </Text>
          </View>
          <Image
            resizeMode="contain"
            source={require("../../../assets/images_app/progress_dot_2d.png")}
            style={styles.indicators}
          />
        </View>

        <View style={styles.buttonWrapper}>
          <Button
            style={styles.nextButton}
            onPress={() => navigation.navigate("loginScreen")}
          >
            Get Started
          </Button>
        </View>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  backgroundImage: {
    flex: 1,
  },
  content: {
    position: "relative",
    display: "flex",
    width: "100%",
    paddingTop: 9,
    paddingBottom: 284,
    flexDirection: "column",
  },
  skipContainer: {
    display: "flex",
    marginTop: 45,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
    paddingHorizontal: 35,
    gap: 10,
  },
  skipText: {
    fontFamily: "League Spartan",
    fontSize: 18,
    color: "#E2F163",
    fontWeight: 500,
  },
  skipIcon: {
    width: 6,
    aspectRatio: 0.55,
  },
  titleContainer: {
    display: "flex",
    marginTop: "355",
    width: "100%",
    paddingHorizontal: 45,
    paddingVertical: 16,
    alignItems: "center",
    justifyContent: "center",
    //   backgroundColor: "",
    backgroundColor: "#B3A0FF",
    // backgroundColor: "red",
  },
  titleIcon: {
    width: 45,
    aspectRatio: 0.88,
    resizeMode: "contain",
  },
  titleTextContainer: {
    marginTop: 15,
    width: "100%",
  },
  titleText: {
    fontFamily: "Poppins",
    fontSize: 20,
    color: "#FFF",
    fontWeight: "700",
    textAlign: "center",
    textTransform: "capitalize",
  },
  indicators: {
    borderRadius: 12,
    marginTop: 9,
    width: 68,
    aspectRatio: 16.95,
  },
  nextButton: {
    borderRadius: 100,
    borderWidth: 0.5,
    borderColor: "#FFF",
    alignSelf: "center",
    marginTop: 18,
    paddingHorizontal: 70,
    paddingVertical: 16,
    textAlign: "center",
    justifyContent: "center",
    // zIndex: 1,
  },
  // nextButtonText: {
  //   fontFamily: "Poppins",
  //   fontSize: 18,
  //   color: "#FFF",
  //   fontWeight: "700",
  //   textAlign: "center",
  //   textTransform: "capitalize",
  // },

  buttonWrapper: {
    maxWidth: "100%",
    paddingBottom: 10,
    alignItems: "center",
  },
});
