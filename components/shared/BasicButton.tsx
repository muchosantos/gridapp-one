import { Pressable } from "react-native";
import CustomText from "./CustomText";

interface BasicButtonProps {
  title: string;
  onPress: () => void;
  color: string;
}
const BasicButton = ({ title, onPress, color }: BasicButtonProps) => {
  return (
    <Pressable
      style={{
        padding: 10,
        marginBottom: 30,
        backgroundColor: color,
        borderRadius: 15,
        marginTop: 20,
      }}
      onPress={onPress}
    >
      <CustomText
        weight="bold"
        style={{ color: "#fff", fontSize: 16, textAlign: "center" }}
      >
        {title}
      </CustomText>
    </Pressable>
  );
};

export default BasicButton;
