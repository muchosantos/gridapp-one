import { formatSimpleDate } from "@/helpers/reusable";
import { RootState } from "@/store/store";
import { Ionicons } from "@expo/vector-icons";
import { View } from "react-native";
import { useSelector } from "react-redux";
import CustomText from "../CustomText";

const MatchHistoryBox = ({ match }: { match: any }) => {
  const reduxMatch = useSelector((state: RootState) => state.match);

  const playerScore = match.result[match.player_id] ?? 0;
  const rivalScore = match.result[match.rival_id] ?? 0;
  const formattedDate = formatSimpleDate(match.created_at);

  return (
    <View
      style={{ flexDirection: "row", alignItems: "center", marginBottom: 15 }}
    >
      {/* levo */}
      <View style={{ paddingRight: 20 }}>
        <CustomText style={{ textAlign: "center", fontSize: 12 }}>
          {formattedDate}
        </CustomText>
        <CustomText style={{ textAlign: "center", fontSize: 12 }}>
          FT
        </CustomText>
      </View>

      {/* sredina */}
      <View
        style={{
          borderRightWidth: 1,
          borderLeftWidth: 1,
          borderColor: "#cecece",
          paddingHorizontal: 20,
          flexGrow: 1,
        }}
      >
        <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
          <CustomText weight="bold">{reduxMatch.player?.full_name}</CustomText>
          <CustomText weight="bold">{playerScore}</CustomText>
        </View>
        <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
          <CustomText weight="light">{reduxMatch.rival?.full_name}</CustomText>
          <CustomText weight="light">{rivalScore}</CustomText>
        </View>
      </View>

      {/* desno */}
      <View style={{ paddingLeft: 20 }}>
      <Ionicons name="tennisball" size={24} color="#C3D82E" />
      </View>
    </View>
  );
};

export default MatchHistoryBox;
