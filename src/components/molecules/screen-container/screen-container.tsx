import React from "react";
import { StatusBar, StyleSheet, View } from "react-native";

interface ScreenContainerProps {
  children: React.ReactNode;
  colorStatusBar?: string;
}

const ScreenContainer = ({ children, colorStatusBar = "white" }: ScreenContainerProps) => {
  return (
    <>
      <StatusBar backgroundColor={colorStatusBar} />
      <View style={style.container}>{children}</View>
    </>
  );
};

const style = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
    position: "relative",
  },
});
export default ScreenContainer;
