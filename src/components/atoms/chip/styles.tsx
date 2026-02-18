import { space } from "@constants/space";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  chip: {
    justifyContent: "center",
    alignItems: "center",
    height: 40,
    backgroundColor: "#eee",
    borderRadius: 40,
    paddingHorizontal: space.m_0_5,
    paddingVertical: space.s_0_5,
  },
  selected: {
    backgroundColor: "black",
    color: "white",
  },
  textSelected: { color: "white" },
});
