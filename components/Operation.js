import { StyleSheet, Text, View } from "react-native";
import React from "react";

const Operation = () => {
  return (
    <View style={styles.div}>
      <Text style={styles.text}>0</Text>
    </View>
  );
};

export default Operation;

const styles = StyleSheet.create({
  div: {
    width: "100%",
    justifyContent: "center",
    alignItems: "flex-end",
    backgroundColor: "#ededed",
    padding: 10,
  },
  text: {
    fontSize: 60,
    color: "#505050",
  },
});
