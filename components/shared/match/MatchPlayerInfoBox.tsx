import { View } from "react-native";
import CustomText from "../CustomText";

interface MatchPlayerInfoBoxProps {
  label: string;
  value: string;
}
const MatchPlayerInfoBox = ({ label, value }: MatchPlayerInfoBoxProps) => {
  return (
    <View
      style={{
        paddingVertical: 10,
        flexDirection: "row",
        justifyContent: "space-between",
      }}
    >
      <CustomText
        weight="bold"
        style={{ fontSize: 16, letterSpacing: -0.4, color: "#7a7a7a" }}
      >
        {label}
      </CustomText>
      <CustomText weight="bold" style={{ fontSize: 16, letterSpacing: -0.4 }}>
        {value}
      </CustomText>
    </View>
  );
};

export default MatchPlayerInfoBox;
