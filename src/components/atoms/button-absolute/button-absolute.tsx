import { space } from "@constants/space";
import React from "react";
import { TouchableOpacity } from "react-native";

interface ButtonAbsoluteActionProp {
  onPress: () => void;
  children: React.ReactNode;
}

const ButtonAbsoluteAction = ({ onPress, children }: ButtonAbsoluteActionProp) => {
  return (
    <TouchableOpacity
      activeOpacity={0.9}
      style={{
        position: "absolute",
        width: 70,
        height: 70,
        borderRadius: 50,
        backgroundColor: "black",
        bottom: space.l_0_5,
        right: space.l_0_5,
        justifyContent: "center",
        alignItems: "center",
      }}
      onPress={onPress}
    >
      {children}
    </TouchableOpacity>
  );
};

export default ButtonAbsoluteAction;
