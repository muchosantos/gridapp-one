import { xpToLevelUp } from "@/helpers/scoreSystem";
import { RootState } from "@/store/store";
import { View } from "react-native";
import { useSelector } from "react-redux";
import CustomText from "../shared/CustomText";

const ProgressBar = () => {
  const player = useSelector((state: RootState) => state.player);

  const maxXP = xpToLevelUp(player.score); // XP potreban za sledeći nivo
  const progress = Math.min((player.xp / maxXP) * 100, 100); // procenat popunjenosti

  return (
    <View
      style={{
        backgroundColor: "#cecece",
        marginTop: 20,
        height: 7,
        borderRadius: 4,
        position: "relative",
      }}
    >
      {/* Popunjeni deo progress bara */}
      <View
        style={{
          backgroundColor: "#3053D7",
          height: 7,
          width: `${progress}%`,
          borderRadius: 4,
        }}
      />

      {/* XP tekst iznad progress bara */}
      <View
        style={{
          position: "absolute",
          top: -20,
          right: 0,
        }}
      >
        <CustomText weight="bold" style={{ fontSize: 12, color: "#fff" }}>
          XP {player.xp} / {maxXP}
        </CustomText>
      </View>
    </View>
  );
};

export default ProgressBar;
