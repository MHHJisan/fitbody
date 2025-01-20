import { Button } from "@/app/_components/Button";
import { useNavigation } from "@react-navigation/native";
import React from "react";
import { Image, StyleSheet, Text, View } from "react-native";
import { Description } from "./_components/Description";

export default function SetUp() {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <View>
        <Image
          onLoadStart={() => console.log("image loding started")}
          source={require("@/assets/images_app/women_4A.png")}
          className="object-contain mt-12 mb-0 w-1.5 aspect-[0.55]"
          accessibilityRole="image"
        />
      </View>

      <View style={styles.contentContainer}>
        <Text style={styles.mainHeading}>
          Consistency Is {"\n"} The Key To Progress.
          {"\n"} Don't Give Up!
        </Text>
      </View>
      <Description />

      <View style={styles.buttonWrapper}>
        <Button
          style={styles.button}
          onPress={() => {
            navigation.navigate("gender");
          }}
        >
          Next
        </Button>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 20,
    backgroundColor: "#232323",
    display: "flex",
    marginLeft: "auto",
    marginRight: "auto",
    maxWidth: 480,
    width: "100%",
    paddingBottom: 37,
    flexDirection: "column",
    overflow: "hidden",
    alignItems: "stretch",
  },
  contentContainer: {
    padding: 20,
    alignItems: "center",
  },
  mainHeading: {
    color: "#E2F163",
    textAlign: "center",
    fontFamily: "Poppins, sans-serif",
    fontSize: 20,
    fontWeight: "700",
    lineHeight: 25,
    textTransform: "capitalize",
    marginTop: 10,
  },
  buttonWrapper: {
    maxWidth: "100%",
    paddingBottom: 10,
    alignItems: "center",
  },
});
