import { ReactNode } from "react";
import { View } from "react-native";
import CustomText from "../shared/CustomText";

interface PlayerInfoBoxProps {
  title: string;
  subtitle: string;
  icon: ReactNode;
}
const PlayerInfoBox = ({ title, subtitle, icon }: PlayerInfoBoxProps) => {
  return (
    <View
      style={{
        backgroundColor: "#fff",
        width: "48%",
        borderRadius: 20,
        paddingHorizontal: 15,
        paddingVertical: 20,
      }}
    >
      {icon}
      <View style={{ marginTop: 20 }}>
        <CustomText weight="bold" style={{ fontSize: 22, letterSpacing: -1 }}>
          {title}
        </CustomText>
        <CustomText
          weight="light"
          style={{ fontSize: 14, letterSpacing: -0.5 }}
        >
          {subtitle}
        </CustomText>
      </View>
    </View>
  );
};


export default PlayerInfoBox