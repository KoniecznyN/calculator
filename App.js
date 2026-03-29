import { StatusBar } from "expo-status-bar";
import {
  StyleSheet,
  Text,
  View,
  Dimensions,
  useColorScheme,
  Switch,
} from "react-native";

import Button from "./components/Button";
import { useState, useEffect } from "react";

export default function App() {
  const [temp, changeTemp] = useState("0");
  const [result, calculateResult] = useState("0");
  const [orientation, setOrientation] = useState(true);
  const [isEnabled, setIsEnabled] = useState(false);

  const isPortrait = () => {
    let dim = Dimensions.get("screen");
    return dim.height >= dim.width;
  };

  Dimensions.addEventListener("change", () => {
    setOrientation(isPortrait);
    console.log(orientation);
  });

  console.log(orientation);

  useEffect(() => {
    setOrientation(isPortrait);
  }, []);

  ////////////////////////////////////////////////
  const colorScheme = useColorScheme();

  useEffect(() => {
    const x = colorScheme === "light" ? false : true;
    setIsEnabled(x);
  }, [colorScheme]);

  const changeSwitchValue = () => setIsEnabled(isEnabled ? false : true);

  ////////////////////////////////////////////////
  let operators = "/*-+";

  let onClick = (n) => {
    switch (n) {
      case ")":
      case "(":
      case "!":
      case "@":
      case "#":
      case "$":
      case "%":
        break;
      case "C":
        changeTemp(0);
        calculateResult(0);
        break;
      case "CE":
        if (temp != 0) {
          let temp2 = temp.slice(0, -1);
          temp2.length == 0 ? (temp2 = 0) : "";
          changeTemp(temp2.toString());
        }
        break;
      case "/":
      case "*":
      case "-":
      case "+":
        operators.includes(temp[temp.length - 1]) ? "" : changeTemp(temp + n);
        break;
      case "=":
        if (operators.includes(temp[temp.length - 1])) {
          let temp2 = temp.slice(0, -1).toString();
          calculateResult(eval(temp2));
        } else {
          calculateResult(eval(temp));
        }
        break;
      default:
        temp == 0 ? changeTemp(n) : changeTemp(temp + n);
        break;
    }
  };

  const getFontSize = (text) => {
    if (text.length <= 3) return 100;
    if (text.length <= 7) return 80;
    return 80;
  };

  return orientation ? (
    <View style={isEnabled ? stylesBlack.main : styles.main}>
      <StatusBar />
      <Switch onValueChange={changeSwitchValue} value={isEnabled} />
      <View style={isEnabled ? stylesBlack.div : styles.div}>
        <Text
          style={isEnabled ? stylesBlack.operation : styles.operation}
          numberOfLines={1}
          adjustsFontSizeToFit
          minimumFontScale={0.5}
        >
          {temp}
        </Text>
      </View>
      <View style={isEnabled ? stylesBlack.div : styles.div}>
        <Text
          style={[styles.result, { fontSize: getFontSize(result) }]}
          numberOfLines={1}
          adjustsFontSizeToFit
          minimumFontScale={0.9}
        >
          {result}
        </Text>
      </View>
      <View style={isEnabled ? stylesBlack.menu : styles.menu}>
        <View style={isEnabled ? stylesBlack.row : styles.row}>
          <Button val="(" size={85} isEnabled={isEnabled} />
          <Button val=")" size={85} isEnabled={isEnabled} />
          <Button val="C" onPress={onClick} size={85} isEnabled={isEnabled} />
          <Button val="CE" onPress={onClick} size={85} isEnabled={isEnabled} />
        </View>
        <View style={isEnabled ? stylesBlack.row : styles.row}>
          <Button val="7" onPress={onClick} size={85} isEnabled={isEnabled} />
          <Button val="8" onPress={onClick} size={85} isEnabled={isEnabled} />
          <Button val="9" onPress={onClick} size={85} isEnabled={isEnabled} />
          <Button val="/" onPress={onClick} size={85} isEnabled={isEnabled} />
        </View>
        <View style={isEnabled ? stylesBlack.row : styles.row}>
          <Button val="4" onPress={onClick} size={85} isEnabled={isEnabled} />
          <Button val="5" onPress={onClick} size={85} isEnabled={isEnabled} />
          <Button val="6" onPress={onClick} size={85} isEnabled={isEnabled} />
          <Button val="*" onPress={onClick} size={85} isEnabled={isEnabled} />
        </View>
        <View style={isEnabled ? stylesBlack.row : styles.row}>
          <Button val="1" onPress={onClick} size={85} isEnabled={isEnabled} />
          <Button val="2" onPress={onClick} size={85} isEnabled={isEnabled} />
          <Button val="3" onPress={onClick} size={85} isEnabled={isEnabled} />
          <Button val="-" onPress={onClick} size={85} isEnabled={isEnabled} />
        </View>
        <View style={isEnabled ? stylesBlack.row : styles.row}>
          <Button val="." onPress={onClick} size={85} isEnabled={isEnabled} />
          <Button val="0" onPress={onClick} size={85} isEnabled={isEnabled} />
          <Button val="=" onPress={onClick} size={85} isEnabled={isEnabled} />
          <Button val="+" onPress={onClick} size={85} isEnabled={isEnabled} />
        </View>
      </View>
    </View>
  ) : (
    <View style={isEnabled ? styles2Black.main : styles2.main}>
      <StatusBar />
      <View style={isEnabled ? styles2Black.menu : styles2.menu}>
        <View style={isEnabled ? stylesBlack.row : styles.row}>
          <Button val="(" size={66} isEnabled={isEnabled} />
          <Button val=")" size={66} isEnabled={isEnabled} />
          <Button val="C" onPress={onClick} size={66} isEnabled={isEnabled} />
          <Button val="CE" onPress={onClick} size={66} isEnabled={isEnabled} />
          <Button val="!" onPress={onClick} size={66} isEnabled={isEnabled} />
        </View>
        <View style={isEnabled ? stylesBlack.row : styles.row}>
          <Button val="7" onPress={onClick} size={66} isEnabled={isEnabled} />
          <Button val="8" onPress={onClick} size={66} isEnabled={isEnabled} />
          <Button val="9" onPress={onClick} size={66} isEnabled={isEnabled} />
          <Button val="/" onPress={onClick} size={66} isEnabled={isEnabled} />
          <Button val="@" onPress={onClick} size={66} isEnabled={isEnabled} />
        </View>
        <View style={isEnabled ? stylesBlack.row : styles.row}>
          <Button val="4" onPress={onClick} size={66} isEnabled={isEnabled} />
          <Button val="5" onPress={onClick} size={66} isEnabled={isEnabled} />
          <Button val="6" onPress={onClick} size={66} isEnabled={isEnabled} />
          <Button val="*" onPress={onClick} size={66} isEnabled={isEnabled} />
          <Button val="#" onPress={onClick} size={66} isEnabled={isEnabled} />
        </View>
        <View style={isEnabled ? stylesBlack.row : styles.row}>
          <Button val="1" onPress={onClick} size={66} isEnabled={isEnabled} />
          <Button val="2" onPress={onClick} size={66} isEnabled={isEnabled} />
          <Button val="3" onPress={onClick} size={66} isEnabled={isEnabled} />
          <Button val="-" onPress={onClick} size={66} isEnabled={isEnabled} />
          <Button val="$" onPress={onClick} size={66} isEnabled={isEnabled} />
        </View>
        <View style={isEnabled ? stylesBlack.row : styles.row}>
          <Button val="." onPress={onClick} size={66} isEnabled={isEnabled} />
          <Button val="0" onPress={onClick} size={66} isEnabled={isEnabled} />
          <Button val="=" onPress={onClick} size={66} isEnabled={isEnabled} />
          <Button val="+" onPress={onClick} size={66} isEnabled={isEnabled} />
          <Button val="%" onPress={onClick} size={66} isEnabled={isEnabled} />
        </View>
      </View>
      <View style={isEnabled ? styles2Black.div : styles2.div}>
        <Text
          style={isEnabled ? stylesBlack.operation : styles.operation}
          numberOfLines={1}
          adjustsFontSizeToFit
          minimumFontScale={0.5}
        >
          {temp}
        </Text>
        <Text
          style={[styles.result, { fontSize: getFontSize(result) }]}
          numberOfLines={1}
          adjustsFontSizeToFit
          minimumFontScale={0.9}
        >
          {result}
        </Text>
      </View>
    </View>
  );
}

const styles2 = StyleSheet.create({
  main: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
  },
  div: {
    flex: 2,
    width: 100,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "column",
  },
  menu: {
    maxWidth: "50%",
    flex: 2,
    width: 100,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "column",
    backgroundColor: "#ededed",
  },
});

const styles2Black = StyleSheet.create({
  main: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    backgroundColor: "#202020",
  },
  div: {
    flex: 2,
    width: 100,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "column",
  },
  menu: {
    maxWidth: "50%",
    flex: 2,
    width: 100,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "column",
    backgroundColor: "#202020",
  },
});

const styles = StyleSheet.create({
  main: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  div: {
    flex: 1,
    width: "100%",
    justifyContent: "center",
    alignItems: "flex-end",
    backgroundColor: "#ededed",
    padding: 10,
  },
  result: {
    width: "100%",
    textAlign: "right",
    fontSize: 100,
    color: "#505050",
  },
  operation: {
    width: "100%",
    textAlign: "right",
    fontSize: 60,
    color: "#989898",
  },
  menu: {
    flex: 4,
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#ededed",
  },
  row: {
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
  },
});

const stylesBlack = StyleSheet.create({
  main: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  div: {
    flex: 1,
    width: "100%",
    justifyContent: "center",
    alignItems: "flex-end",
    backgroundColor: "#202020",
    padding: 10,
  },
  result: {
    width: "100%",
    textAlign: "right",
    fontSize: 100,
    color: "#505050",
  },
  operation: {
    width: "100%",
    textAlign: "right",
    fontSize: 60,
    color: "#989898",
  },
  menu: {
    flex: 4,
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#202020",
  },
  row: {
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
  },
});
