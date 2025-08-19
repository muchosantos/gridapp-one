import React from "react";
import { StyleProp, Text, TextProps, TextStyle } from "react-native";

interface CustomTextProps extends TextProps {
  style?: StyleProp<TextStyle>;
  weight?: "regular" | "bold" | "light"; // opcioni prop za težinu fonta
}

const CustomText: React.FC<CustomTextProps> = ({
  style,
  weight = "regular",
  children,
  ...rest
}) => {
  let fontFamily = "NunitoRegular";
  if (weight === "bold") fontFamily = "NunitoBold";
  else if (weight === "light") fontFamily = "NunitoLight";

  return (
    <Text style={[{ fontFamily, color: "#000" }, style]} {...rest}>
      {children}
    </Text>
  );
};

export default CustomText;
