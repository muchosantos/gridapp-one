import { View } from "react-native";
import CustomText from "./CustomText";

interface ScoreBoxProps {
  score?: number | null;
  position?: boolean;
  font?:number
  padding?:number
}

const ScoreBox: React.FC<ScoreBoxProps> = ({ score, position, font, padding }) => {
 
  return (
    <View
      style={{
        alignSelf: position ? "center" : "flex-start",
        padding: padding ? padding : 5,
        borderRadius: 6,
        backgroundColor: "#3053D7",
      }}
    >
      <CustomText weight="regular" style={{ color: "#fff", fontSize: font ? font : 10 }}>
        Score {score && score}
      </CustomText>
    </View>
  );
};

export default ScoreBox;
