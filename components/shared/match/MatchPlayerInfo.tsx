import { Image, View } from "react-native";
import CustomText from "../CustomText";
import MatchPlayerInfoBox from "./MatchPlayerInfoBox";

interface MatchPlayerInfoProps {
  profileImage: string;
  name: string;
  hand: string;
  surface: string;
  winRate: string;
  height: number;
  fitness: string;
}
const MatchPlayerInfo = ({
  profileImage,
  name,
  hand,
  surface,
  winRate,
  height,
  fitness,
}: MatchPlayerInfoProps) => {

  return (
    <View style={{ marginTop: 20, padding: 10 }}>
      {/* gornji deo */}
      <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
        <Image
          style={{
            width: 60,
            height: 60,
            borderRadius: 1000,
            backgroundColor: "#cecece",
          }}
          source={{ uri: profileImage }}
        />
        <CustomText weight="bold" style={{ fontSize: 18, letterSpacing: -0.5 }}>
          {name}
        </CustomText>
      </View>

      <View style={{ marginTop: 10 }}>
        <MatchPlayerInfoBox label={"Ruka igranja"} value={hand} />
        <MatchPlayerInfoBox label={"Visina"} value={`${height} cm`} />
        <MatchPlayerInfoBox label={"Preferirana podloga"} value={surface} />
        <MatchPlayerInfoBox label={"Fizicka spremnost"} value={fitness} />
        <MatchPlayerInfoBox label={"Procenat pobeda"} value={winRate} />
      </View>
    </View>
  );
};

export default MatchPlayerInfo;
