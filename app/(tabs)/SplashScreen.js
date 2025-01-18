import React, { useEffect } from "react";
import { SafeAreaView, Image, Text, View, StyleSheet } from "react-native";

export default function SplashScreen({ navigation }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace("MainApp"); // Navigate to MainApp after 2 seconds
    }, 2000);

    // Cleanup the timer
    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "black" }}>
      <View style={styles.logoContainer}>
        <Image
          resizeMode="contain"
          source={require("@/assets/images_app/Group.png")}
          style={styles.logoImage}
          accessible={true}
          accessibilityLabel="Fitbody logo"
        />
        <View style={styles.titleContainer}>
          <Text style={styles.titleText} accessibilityRole="header">
            <Text style={styles.fit}>FIT</Text>
            <Text style={styles.body}>BODY</Text>
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  logoContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  logoImage: {
    width: 135,
    aspectRatio: 2.14,
  },
  titleContainer: {
    marginTop: 26,
  },
  titleText: {
    fontFamily: "Poppings, sans-sarif",
    fontSize: 40,
    color: "rgba(226, 241, 99, 1)",
    fontStyle: "italic",
    textAlign: "center",
  },
  fit: {
    fontFamily: "Poppings",
    fontWeight: "bold",
    fontStyle: "italic",
  },
});
