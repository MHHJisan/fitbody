import React from "react";
import { Image, StyleSheet, Text, View } from "react-native";
import TitleBar from "./_component/TitleBar";
import { Button } from "@/app/_components/Button";

export default function SetFingerPrint({ navigation }) {
  return (
    <View style={styles.container}>
      <TitleBar
        title="Set Your Fingerprint"
        iconSource={require("./../../../assets/images_app/arrowLeft.png")}
      />

      <Text style={styles.description}>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
        tempor incididunt ut labore et dolore magna aliqua.
      </Text>

      <View style={styles.fingerprintContainer}>
        <Image
          resizeMode="contain"
          source={require("./../../../assets/images_app/finger_print.png")}
          style={styles.icon}
          accessible={true}
          //   accessibilityLabel={icon.alt}
        />
      </View>

      <Button onPress={() => navigation.navigate("setFingerPrint")}>
        Skip
      </Button>

      <Button onPress={() => navigation.navigate("setUp")}>Continue</Button>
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
  description: {
    color: "#FFF",
    textAlign: "center",
    fontFamily: "League Spartan",
    fontSize: 14,
    fontWeight: "300",
    lineHeight: 14,
    marginTop: 55,
    marginBottom: 37,
  },

  fingerprintContainer: {
    width: "100%",
    paddingHorizontal: 41,
    marginTop: 31,
    backgroundColor: "#B3A0FF",
    padding: 20,
    alignItems: "center",
    textAlign: "center",
  },
  icon: {
    textAlign: "center",
  },
});
