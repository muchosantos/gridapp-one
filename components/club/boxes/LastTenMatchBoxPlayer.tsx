import CustomText from "@/components/shared/CustomText";
import ScoreBox from "@/components/shared/ScoreBox";
import { shortenName } from "@/helpers/reusable";
import { Ionicons } from "@expo/vector-icons";
import { Image, View } from "react-native";

interface LastTenBoxPlayerProps {
  border: boolean;
  playerName: string;
  playerId: string;
  playerImage: string;
  playerScore: number;
  winner: boolean;
  result:number
}
const LastTenBoxMatchPlayer = ({
  border,
  playerName,
  playerImage,
  playerScore,
  winner,
  result
}: LastTenBoxPlayerProps) => {
  return (
    <View
      style={{
        flexDirection: "row",
        paddingVertical: 20,
        justifyContent: "space-between",
        alignItems: "center",
        borderBottomWidth: border ? 0.5 : 0,
        borderBottomColor: "#cecece",
        marginHorizontal: 10,
      }}
    >
      <View style={{ flexDirection: "row", gap: 10 }}>
        <Image
          style={{
            width: 50,
            height: 50,
            borderRadius: 1000,
            backgroundColor: "#cecece",
          }}
          source={{ uri: playerImage }}
        />
        <View style={{ gap: 5 }}>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
            <CustomText weight="bold" style={{ fontSize: 18 }}>
              {shortenName(playerName)}
            </CustomText>
            {winner && <Ionicons name="tennisball" size={18} color="#C3D82E" />}
          </View>
          <ScoreBox score={playerScore} />
        </View>
      </View>
      <View>
        <CustomText weight="bold" style={{ fontSize: 30 }}>
          {result}
        </CustomText>
      </View>
    </View>
  );
};

export default LastTenBoxMatchPlayer;
