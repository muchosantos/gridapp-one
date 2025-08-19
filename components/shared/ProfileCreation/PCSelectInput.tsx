import { useEffect, useRef } from "react";
import { Animated, Pressable, View } from "react-native";

import CustomText from "../CustomText";

interface PCSelectInputProps {
  title: string;
  icon?: (color: string) => React.ReactNode;
  isSelected: boolean;
  onPress: () => void;
}

const PCSelectInput = ({
  title,
  icon,
  isSelected,
  onPress,
}: PCSelectInputProps) => {
  const animation = useRef(new Animated.Value(isSelected ? 1 : 0)).current;

  useEffect(() => {
    Animated.timing(animation, {
      toValue: isSelected ? 1 : 0,
      duration: 150,
      useNativeDriver: false,
    }).start();
  }, [isSelected, animation]);

  const backgroundColor = animation.interpolate({
    inputRange: [0, 1],
    outputRange: ["#e5e5e5", "#fff"],
  });

  const borderColor = animation.interpolate({
    inputRange: [0, 1],
    outputRange: ["transparent", "#3053D7"],
  });

  const iconColor = isSelected ? "#05003F" : "#7a7a7a";

  return (
    <Animated.View
      style={{
        backgroundColor,
        borderColor,
        borderWidth: 1,
        flex: 1,
        flexDirection: "row",
        alignItems: "center",
        marginVertical: 10,
        borderRadius: 10,
      }}
    >
      <Pressable
        onPress={onPress}
        style={{
          flexDirection: "row",
          alignItems: "center",
          flex: 1,
          padding: 10,
          borderRadius: 10,
          paddingVertical: 16,
        }}
      >
        {icon && <View style={{ marginRight: 10 }}>{icon(iconColor)}</View>}
        <CustomText style={{ color: iconColor }}>{title}</CustomText>
      </Pressable>
    </Animated.View>
  );
};

export default PCSelectInput;
