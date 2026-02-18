import { space } from "@constants/space";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  contentContainer: {
    paddingHorizontal: space.l_0_5,
    paddingBottom: 100,
  },
  columnWrapperStyle: {
    justifyContent: "space-between",
    gap: space.m_0_5,
    marginBottom: space.m_0_5,
  },
});
