import { getTextVariant } from "@constants/text-variants";
import React from "react";
import { Text as RNText, TextProps as RNTextProps } from "react-native";

interface TextProps extends RNTextProps {
  children: React.ReactNode;
  variant: keyof typeof getTextVariant;
  isBold?: boolean;
  
}

const Text = ({ variant, children, isBold = false, ...props }: TextProps) => {
  const stylesText = getTextVariant[variant];

  return (
    <RNText style={[stylesText, isBold && { fontWeight: "bold" }]} {...props}>
      {children}
    </RNText>
  );
};

export default Text;
