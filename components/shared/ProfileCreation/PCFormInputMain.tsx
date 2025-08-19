import { useEffect, useRef } from "react";
import { Animated, TextInput, TextInputProps } from "react-native";

interface PCFormInputMainProps extends TextInputProps {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  width?: string;
}
const PCFormInputMain: React.FC<PCFormInputMainProps> = ({
  label,
  value,
  onChangeText,
  width,
  ...rest
}) => {
  const isFilled = value.trim().length > 0;

  const animation = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(animation, {
      toValue: isFilled ? 1 : 0,
      duration: 150,
      useNativeDriver: false, // jer animiraš boje
    }).start();
  }, [isFilled, animation]);

  const backgroundColor = animation.interpolate({
    inputRange: [0, 1],
    outputRange: ["#e5e5e5", "#fff"],
  });

  const borderColor = animation.interpolate({
    inputRange: [0, 1],
    outputRange: ["transparent", "#3053D7"],
  });

  return (
    <Animated.View
      style={{
        backgroundColor,
        borderColor,
        borderWidth: 1,
        padding: 10,
        borderRadius: 10,
        marginVertical: 10,
        paddingVertical: 16,
        flex: width ? 0 : 1,
     
      }}
    >
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={label}
        {...rest}
      />
    </Animated.View>
  );
};

export default PCFormInputMain