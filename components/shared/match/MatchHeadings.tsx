import { View } from "react-native";
import CustomText from "../CustomText";

interface MatchHeadingsProps {
  title: string;
  subtitle: string;
}
const MatchHeadings = ({ title, subtitle }: MatchHeadingsProps) => {
  return (
    <View>
      <CustomText
        style={{ textAlign: "center", fontSize: 18, marginBottom: 10 }}
        weight="bold"
      >
        {title}
      </CustomText>
      <CustomText style={{ textAlign: "center", fontSize: 12 }}>
        {subtitle}
      </CustomText>
    </View>
  );
};

export default MatchHeadings;
