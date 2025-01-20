import React, { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { BackButton } from "./_components/BackButton";
import { Description } from "./_components/Description";
import { GenderOption } from "./_components/GenderOption";

export default function Gender() {
  const [selectedGender, setSelectedGender] = useState();
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <BackButton />
        <Text style={styles.title}>What's Your Gender</Text>
      </View>
      <Description />

      <View style={styles.genderOptions}>
        <GenderOption
          imageUri={require("@/assets/images_app/male.png")}
          label="Male"
          isSelected={selectedGender === "male"}
        />
      </View>
    </View>
  );
}

styles = StyleSheet.create({
  container: {
    borderRadius: 20,
    backgroundColor: "#232323",
    display: "flex",
    marginLeft: "auto",
    marginRight: "auto",
    maxWidth: 480,
    width: "100%",
    paddingTop: 9,
    paddingBottom: 51,
    alignItems: "center",
  },
  header: {
    alignSelf: "stretch",
    paddingHorizontal: 35,
    marginTop: 20,
  },
  title: {
    color: "#FFF",
    fontFamily: "Poppins",
    fontSize: 25,
    fontWeight: "700",
    textTransform: "capitalize",
    alignSelf: "center",
    marginTop: 36,
  },
});
