import { RootState } from "@/store/store";
import { Image, View } from "react-native";
import { useSelector } from "react-redux";
import CustomText from "../shared/CustomText";
import ScoreBox from "../shared/ScoreBox";

const PlayerHeaderInfoSection = () => {
  const player = useSelector((state: RootState) => state.player);
  return (
    <View style={{ marginTop: 20 }}>
      <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
        {/* image placeholder za sada */}
        <Image
          resizeMode="contain"
          source={{ uri: player.profile_image! }}
          style={{
            borderWidth: 1,
            width: 75,
            height: 75,
            borderRadius: 1000,
            backgroundColor: "#cecece",
          }}
        />

        <View>
          <CustomText
            weight="bold"
            style={{
              color: "#fff",
              fontSize: 20,
              marginBottom: 10,
              letterSpacing: -0.8,
            }}
          >
            {player.full_name}
          </CustomText>
          <ScoreBox score={player.score} />
        </View>
      </View>
    </View>
  );
};

export default PlayerHeaderInfoSection;
