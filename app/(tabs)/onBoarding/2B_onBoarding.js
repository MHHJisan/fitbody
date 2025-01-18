import React from "react";
import {
  Image,
  ImageBackground,
  Pressable,
  StyleSheet,
  View,
  Text,
} from "react-native";

export default function Onboarding2b({ navigation }) {
  return (
    <ImageBackground
      source={require("../../../assets/images_app/beautiful-young-sporty-man.png")}
      resizeMode="cover"
      style={styles.backgroundImage}
    >
      <View style={styles.content}>
        <View style={styles.skipContainer}>
          <Text style={styles.skipText}>Skip</Text>
          <Image
            resizeMode="contain"
            source={require("../../../assets/images_app/arrowRight.png")}
            style={styles.skipIcon}
          />
        </View>
        <View style={styles.titleContainer}>
          <Image
            resizeMode="contain"
            source={require("../../../assets/images_app/workout.png")}
            style={styles.titleIcon}
          />
          <View style={styles.titleTextContainer}>
            <Text style={styles.titleText}>
              Start Your Journey Towards A more Active Lifestyle
            </Text>
          </View>
          <Image
            resizeMode="contain"
            source={require("../../../assets/images_app/progress_dot.png")}
            style={styles.indicators}
          />
        </View>

        <Pressable
          style={styles.nextButton}
          onPress={() => navigation.navigate("Onboarding2c")}
        >
          <Text style={styles.nextButtonText}>Next</Text>
        </Pressable>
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
    marginTop: "255",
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
    width: 38,
    aspectRatio: 0.88,
    resizeMode: "cover",
  },
  titleTextContainer: {
    marginTop: 9,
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
  },
  nextButtonText: {
    fontFamily: "Poppins",
    fontSize: 18,
    color: "#FFF",
    fontWeight: "700",
    textAlign: "center",
    textTransform: "capitalize",
  },
});
