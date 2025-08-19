import { fetchLastTenMatchesForPlayer } from "@/helpers/reusable";
import { useQuery } from "@tanstack/react-query";
import { FlatList, View } from "react-native";
import LastTenMatchBox from "../club/boxes/LastTenMatchBox";
import HomeMainTitle from "../shared/HomeMainTitle";

interface OnlyFinishedMatchForPlayersProps {
  playerId: string;
}
const OnlyFinishedMatchForPlayers = ({
  playerId,
}: OnlyFinishedMatchForPlayersProps) => {
  const {
    data: matches,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["fetchLastTenMatchesForPlayer", playerId],
    queryFn: () => fetchLastTenMatchesForPlayer(playerId!),
    enabled: !!playerId,
  });

  return (
    <View style={{ marginVertical: 30 }}>
      {matches?.length !== 0 && (
        <HomeMainTitle
          title="Završeni mečevi"
          subtitle="Poslednjih 10 završenih mečeva"
        />
      )}
      <FlatList
        data={matches}
        keyExtractor={(item) => item.id.toString()} // koristimo id umesto item.toString()
        renderItem={({ item }) => <LastTenMatchBox item={item} />}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ gap: 20, paddingHorizontal: 20 }}
      />
    </View>
  );
};

export default OnlyFinishedMatchForPlayers;
