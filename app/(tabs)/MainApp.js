import React, { useEffect } from "react";
import {
  SafeAreaView,
  Text,
  StyleSheet,
  Image,
  ImageBackground,
} from "react-native";

export default function MainApp({ navigation }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace("Onboarding2b");
    }, 5000);
    return () => clearTimeout(timer);
  }, [navigation]);
  return (
    <ImageBackground
      source={require("@/assets/images_app/beautiful-young-sporty.png")}
      style={styles.backgroundImage}
      resizeMode="cover"
    >
      <SafeAreaView style={styles.container}>
        <Text style={styles.welcomeTo}>Welcome to</Text>
        <Image
          resizeMode="contain"
          source={require("@/assets/images_app/Group.png")}
          style={styles.logoImage}
          accessibility={true}
          accessibilityLabel="Fitbody Logo"
        />
        <Text>
          <Text style={styles.fit}>FIT</Text>
          <Text style={styles.body}>BODY</Text>
        </Text>
      </SafeAreaView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  backgroundImage: {
    flex: 1,
  },
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  welcomeTo: {
    padding: 16,
    fontFamily: "League Spartan, sans-serif",
    fontSize: 25,
    fontWeight: 400,
    lineHeight: 30,
    color: "#e2f163",
  },
  logoImage: {
    width: 135,
    aspectRatio: 2.14,
  },
  text: {
    fontSize: 24,
    fontWeight: "bold",
    color: "black",
  },
  fit: {
    fontSize: 40,
    color: "blue",
    fontWeight: "800",
    fontStyle: "italic",
  },
  body: {
    fontSize: 40,
    color: "yellow",
    fontWeight: "400",
    fontStyle: "italic",
  },
});
