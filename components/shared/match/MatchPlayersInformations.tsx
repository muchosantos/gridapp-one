import { RootState } from "@/store/store";
import { View } from "react-native";
import { useSelector } from "react-redux";
import MatchHeadings from "./MatchHeadings";
import MatchPlayerInfo from "./MatchPlayerInfo";

const MatchPlayersInformations = () => {
  const match = useSelector((state: RootState) => state.match);

  return (
    <View style={{ marginVertical: 30 }}>
      <MatchHeadings
        title="Informacije igrača"
        subtitle="Lične informacije igrača"
      />

      {match.player?.id && (
        <MatchPlayerInfo
          profileImage={match.player.image!}
          name={match.player.full_name!}
          hand={match.player.hand!}
          height={match.player.height!}
          surface={match.player.surface!}
          fitness={match.player.fitness!}
          winRate={match.player.winRate!}
        />
      )}

      {match.rival?.id && match.reservationStatus !== "canceled" && (
        <MatchPlayerInfo
          profileImage={match.rival.image!}
          name={match.rival.full_name!}
          hand={match.rival.hand!}
          height={match.rival.height!}
          surface={match.rival.surface!}
          fitness={match.rival.fitness!}
          winRate={match.rival.winRate!}
        />
      )}
    </View>
  );
};

export default MatchPlayersInformations;
