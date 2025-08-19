import { RootState } from "@/store/store";
import { supabase } from "@/utils/supabase";
import { useQuery } from "@tanstack/react-query";
import React from "react";
import { View } from "react-native";
import { useSelector } from "react-redux";
import MatchHeadings from "./MatchHeadings";
import MatchHistoryBox from "./MatchHistoryBox";

const fetchLastFiveMatches = async (playerId: string, rivalId: string) => {
  const { data, error } = await supabase
    .from("reservations")
    .select("id, player_id, rival_id, result, winner, created_at")
    .or(
      `and(player_id.eq.${playerId},rival_id.eq.${rivalId}),and(player_id.eq.${rivalId},rival_id.eq.${playerId})`
    )
    .order("created_at", { ascending: false })
    .limit(5);

  if (error) {
    console.error("Error fetching last five matches:", error);
    return null;
  }

  return data;
};

const MatchHistory = () => {
  const match = useSelector((state: RootState) => state.match);
  const playerId = match.player?.id;
  const rivalId = match.rival?.id;

  const {
    data: matches,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["lastFiveMatches", playerId, rivalId],
    queryFn: () => fetchLastFiveMatches(playerId!, rivalId!),
    enabled: !!playerId && !!rivalId,
  });

  const filteredMatches = matches
  ?.filter((m) => m.id !== match.reservation_id)
  ?.filter((m) => m.result !== null); // ako želiš samo odigrane mečeve

  return (
    <>
      {filteredMatches?.length !== 0 && (
        <View
          style={{
            paddingVertical: 20,
            borderBottomColor: "#cecece",
            borderBottomWidth: 1,
          }}
        >
          <MatchHeadings
            title="Istorija mečeva"
            subtitle="Poslednjih 5 susreta"
          />

          <View style={{ marginTop: 30 }}>
            {filteredMatches &&
              filteredMatches.length > 0 &&
              filteredMatches.map((match) => (
                <MatchHistoryBox key={match.id} match={match} />
              ))}
          </View>
        </View>
      )}
    </>
  );
};

export default MatchHistory;
