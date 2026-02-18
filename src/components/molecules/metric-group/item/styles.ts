import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  row: {
    width: "100%",
    flexDirection: "row",
  },
  nameContainer: {
    width: "25%",
  },
  valueContainer: {
    width: "15%",
    alignItems: "center",
  },
  barContainer: {
    width: "60%",
    justifyContent: "center",
  },
  bar: {
    backgroundColor: "black",
    borderRadius: 30,
    height: 10,
  },
});
