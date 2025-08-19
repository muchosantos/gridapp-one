import { calculateWinPercentage } from "@/helpers/reusable";
import { View } from "react-native";
import CustomText from "../shared/CustomText";

interface ProfilePlayerMatchStatsProps {
  matches_played: number;
  matches_won: number;
}
const ProfilePlayerMatchStats = ({
  matches_played,
  matches_won,
}: ProfilePlayerMatchStatsProps) => {
  const winRate = calculateWinPercentage(matches_played | 0, matches_won | 0);

  return (
    <View
      style={{
        paddingHorizontal: 20,
        flexDirection: "row",
        marginTop: 30,
      }}
    >
      <View style={{ alignItems: "center", width: "33%" }}>
        <CustomText weight="bold" style={{ fontSize: 25, letterSpacing: -1 }}>
          {matches_played | 0}
        </CustomText>
        <CustomText
          style={{ color: "#7a7a7a", letterSpacing: -0.5, fontSize: 14 }}
        >
          Mečeva
        </CustomText>
      </View>
      <View
        style={{
          alignItems: "center",
          width: "33%",
          borderRightWidth: 0.5,
          borderLeftWidth: 0.5,
          borderRightColor: "#cecece",
          borderLeftColor: "#cecece",
        }}
      >
        <CustomText style={{ fontSize: 25, letterSpacing: -1 }} weight="bold">
          {matches_won | 0}
        </CustomText>
        <CustomText
          style={{ color: "#7a7a7a", letterSpacing: -0.5, fontSize: 14 }}
        >
          Pobeda
        </CustomText>
      </View>
      <View style={{ alignItems: "center", width: "33%" }}>
        <CustomText style={{ fontSize: 25, letterSpacing: -1 }} weight="bold">
          {winRate}
        </CustomText>
        <CustomText
          style={{ color: "#7a7a7a", letterSpacing: -0.5, fontSize: 14 }}
        >
          Win Rate
        </CustomText>
      </View>
    </View>
  );
};

export default ProfilePlayerMatchStats;
