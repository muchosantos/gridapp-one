import HomeMainTitle from "@/components/shared/HomeMainTitle";
import { fetchLastTenMatchesForClub } from "@/helpers/reusable";
import { useQuery } from "@tanstack/react-query";
import { FlatList, View } from "react-native";
import LastTenMatchBox from "./LastTenMatchBox";

interface LastTenMatchesForClubProps {
  adminId: string;
}
const LastTenMatchesForClub = ({ adminId }: LastTenMatchesForClubProps) => {
  const {
    data: matches,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["lastTenMatchesForClub", adminId],
    queryFn: () => fetchLastTenMatchesForClub(adminId!),
    enabled: !!adminId,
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

export default LastTenMatchesForClub;
