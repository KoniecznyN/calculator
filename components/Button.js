import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Dimensions,
} from "react-native";
import React, { useState } from "react";

const Button = ({ val, onPress, size, isEnabled }) => {
  return (
    <TouchableOpacity
      style={
        isEnabled
          ? [
              stylesBlack.button,
              { width: size, height: size, borderRadius: size / 5 }, // Podstawowy styl
              val === "C" || val === "CE" ? stylesBlack.buttonSpecial : null, // Styl dla specjalnych przycisków
              val === "/" || val === "*" || val === "-" || val === "+"
                ? stylesBlack.buttonOperations
                : null,
              val === "!" ||
              val === "@" ||
              val === "#" ||
              val === "$" ||
              val === "%"
                ? stylesBlack.buttonSuper
                : null, // Styl dla operatorów
            ]
          : [
              styles.button,
              { width: size, height: size, borderRadius: size / 5 }, // Podstawowy styl
              val === "C" || val === "CE" ? styles.buttonSpecial : null, // Styl dla specjalnych przycisków
              val === "/" || val === "*" || val === "-" || val === "+"
                ? styles.buttonOperations
                : null,
              val === "!" ||
              val === "@" ||
              val === "#" ||
              val === "$" ||
              val === "%"
                ? styles.buttonSuper
                : null, // Styl dla operatorów
            ]
      }
      onPress={() => onPress(val)}
    >
      <Text
        style={
          isEnabled
            ? [
                stylesBlack.text,
                { fontSize: size / 3 },
                val === "C" ||
                val === "CE" ||
                val === "!" ||
                val === "@" ||
                val === "#" ||
                val === "$" ||
                val === "%"
                  ? stylesBlack.textSpecial
                  : null,
              ]
            : [
                styles.text,
                { fontSize: size / 3 },
                val === "C" ||
                val === "CE" ||
                val === "!" ||
                val === "@" ||
                val === "#" ||
                val === "$" ||
                val === "%"
                  ? styles.textSpecial
                  : null,
              ]
        }
      >
        {val}
      </Text>
    </TouchableOpacity>
  );
};

export default Button;

const styles = StyleSheet.create({
  button: {
    margin: 5,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "white",
  },
  buttonSpecial: {
    backgroundColor: "rgb(0,100,250)",
  },
  buttonOperations: {
    backgroundColor: "lightgray",
  },
  buttonSuper: {
    backgroundColor: "purple",
  },
  text: {
    textAlign: "center",
  },
  textSpecial: {
    color: "white",
  },
});

const stylesBlack = StyleSheet.create({
  button: {
    margin: 5,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#101010",
  },
  buttonSpecial: {
    backgroundColor: "rgb(0,100,250)",
  },
  buttonOperations: {
    backgroundColor: "#4CBB17",
  },
  buttonSuper: {
    backgroundColor: "purple",
  },
  text: {
    textAlign: "center",
    color: "white",
  },
  textSpecial: {
    color: "white",
  },
});
