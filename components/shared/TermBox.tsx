import { View } from "react-native";
import CustomText from "./CustomText";

interface TermBoxProps {
  title: string;
  text: string;
}
const TermBox = ({ title, text }: TermBoxProps) => {
  return (
    <View style={{ marginVertical: 20 }}>
      <CustomText
        weight="bold"
        style={{ fontSize: 18, marginBottom: 10, letterSpacing: -0.5 }}
      >
        {title}
      </CustomText>
      <CustomText style={{ fontSize: 14, color: "#000", opacity: 0.5 }}>
        {text}
      </CustomText>
    </View>
  );
};

export default TermBox;
