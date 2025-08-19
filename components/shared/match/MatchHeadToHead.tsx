import { fetchHeadToHeadMatches, shortenName } from "@/helpers/reusable";
import { RootState } from "@/store/store";
import { useQuery } from "@tanstack/react-query";
import { View } from "react-native";
import { useSelector } from "react-redux";
import MatchHeadings from "./MatchHeadings";
import MatchHeadToHeadPlayer from "./MatchHeadToHeadPlayer";



const calculateWins = (matches: any[], playerId: string, rivalId: string) => {
  let playerWins = 0;
  let rivalWins = 0;

  matches.forEach((match) => {
    if (match.winner === playerId) playerWins++;
    else if (match.winner === rivalId) rivalWins++;
  });

  return { playerWins, rivalWins };
};

const MatchHeadToHead = () => {
  const match = useSelector((state: RootState) => state.match);

  const playerId = match.player?.id;
  const rivalId = match.rival?.id;

  const {
    data: matches,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["headToHeadMatches", playerId, rivalId],
    queryFn: () => fetchHeadToHeadMatches(playerId!, rivalId!),
    enabled: !!playerId && !!rivalId,
  });

  const { playerWins, rivalWins } = matches
    ? calculateWins(matches, playerId!, rivalId!)
    : { playerWins: 0, rivalWins: 0 };

  return (
    <View
      style={{
        borderBottomWidth: 1,
        paddingBottom: 20,
        borderBottomColor: "#cecece",
      }}
    >
      <MatchHeadings title="Medjusobni susreti" subtitle="H2H Statistika" />

      <View style={{ flexDirection: "row", marginTop: 20 }}>
        <MatchHeadToHeadPlayer
          name={shortenName(match.player?.full_name)}
          score={playerWins}
          profileImage={match.player?.image ?? undefined}
        />
        <MatchHeadToHeadPlayer
          name={shortenName(match.rival?.full_name)}
          score={rivalWins}
          right={true}
          profileImage={match.rival?.image ?? undefined}
        />
      </View>
    </View>
  );
};

export default MatchHeadToHead;
