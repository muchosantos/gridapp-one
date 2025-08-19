import AppSafeAreaView from "@/components/shared/AppSafeAreaView";
import CustomText from "@/components/shared/CustomText";
import GoBackSecondary from "@/components/shared/GoBackSecondary";
import { RootState } from "@/store/store";
import { supabase } from "@/utils/supabase";
import { useQuery } from "@tanstack/react-query";
import React, { ReactNode } from "react";
import {
  ActivityIndicator,
  Dimensions,
  Image,
  ScrollView,
  View,
} from "react-native";
import { useSelector } from "react-redux";

const fetchTournamentDetails = async (tournamentId: string) => {
  const { data, error } = await supabase
    .from("tournaments")
    .select(
      `
      *,
      tournament_groups (
        id,
        name,
        tournament_participants (
          id,
          player_id,
          players (id, full_name, profile_image),
          played,
          tour_score,
          pts
        )
      )
    `
    )
    .eq("id", tournamentId)
    .single();

  if (error) {
    console.error("Greška pri dohvaćanju turnira:", error);
    return null;
  }

  return data;
};

const Leaderboard = () => {
  // ovde sada trebam da povucem ovo po grupama i to.
  const tournament = useSelector((state: RootState) => state.tournament);

  const {
    data: tournamentInfo,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["fetchTournamentDetails"],
    queryFn: () => fetchTournamentDetails(tournament?.tournament_id!), // query se poziva samo ako playerId postoji
    enabled: !!tournament.tournament_id,
  });

  return (
    <AppSafeAreaView>
      {isLoading && (
        <View
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: Dimensions.get("window").width,
            height: Dimensions.get("window").height,
            justifyContent: "center",
            alignItems: "center",
            zIndex: 9999,
          }}
        >
          <ActivityIndicator size="large" color="#C3D82E" />
        </View>
      )}

      {!isLoading && (
        <>
          <GoBackSecondary
            title="Tabela"
            padding
            resetState={false}
            showSave={false}
          />

          <ScrollView
            contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 30 }}
            showsVerticalScrollIndicator={false}
          >
            {tournamentInfo?.tournament_groups?.map((group: any) => (
              <LeaderboardGroupContainer key={group.id} title={group.name}>
                {group.tournament_participants
                  ?.sort((a: any, b: any) => {
                    const ptsA = parseInt(a.pts || "0", 10);
                    const ptsB = parseInt(b.pts || "0", 10);
                    return ptsB - ptsA; // od najviše ka najmanje
                  })
                  .map((participant: any, index: number) => (
                    <LeaderboardPlayer
                      key={participant.id}
                      index={index + 1}
                      playerName={participant.players?.full_name || "Nepoznat"}
                      played={participant.played || "0"}
                      score={participant.tour_score || "0"}
                      points={participant.pts || "0"}
                      playerImage={participant.players?.profile_image!}
                    />
                  ))}
              </LeaderboardGroupContainer>
            ))}
          </ScrollView>
        </>
      )}
    </AppSafeAreaView>
  );
};

export default Leaderboard;

interface LeaderboardGroupContainerProps {
  children: ReactNode;
  title: string;
}
const LeaderboardGroupContainer = ({
  children,
  title,
}: LeaderboardGroupContainerProps) => {
  return (
    <View
      style={{ borderRadius: 10, marginBottom: 30, backgroundColor: "#fff" }}
    >
      <CustomText
        weight="bold"
        style={{
          padding: 20,
          borderBottomWidth: 1,
          borderBottomColor: "#cecece",
          fontSize: 18,
        }}
      >
        {title}
      </CustomText>

      <View
        style={{
          padding: 10,
          flexDirection: "row",
          justifyContent: "space-between",
        }}
      >
        <CustomText style={{ width: "5%", color: "#7a7a7a" }}>#</CustomText>
        <CustomText style={{ width: "50%", color: "#7a7a7a" }}>
          Igrač
        </CustomText>
        <CustomText style={{ width: "20%", color: "#7a7a7a" }}>
          Odigrano
        </CustomText>
        <CustomText style={{ width: "10%", color: "#7a7a7a" }}>Skor</CustomText>
        <CustomText style={{ width: "10%", color: "#7a7a7a" }}>
          Poeni
        </CustomText>
      </View>

      {children}
    </View>
  );
};

interface LeaderboardPlayerProps {
  index: number;
  playerName: string;
  played: number;
  score: string;
  points: number;
  playerImage: string;
}
const LeaderboardPlayer = ({
  index,
  playerName,
  played,
  score,
  points,
  playerImage,
}: LeaderboardPlayerProps) => {
  return (
    <View
      style={{
        padding: 10,
        paddingVertical: 15,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <CustomText style={{ width: "5%" }}>{index}.</CustomText>
      <View
        style={{
          width: "50%",
          flexDirection: "row",
          alignItems: "center",
          gap: 5,
        }}
      >
        <Image
          style={{
            width: 30,
            height: 30,
            borderRadius: 200,
            backgroundColor: "#cecece",
          }}
          source={{ uri: playerImage }}
        />
        <CustomText>{playerName}</CustomText>
      </View>
      <CustomText style={{ width: "20%" }}>{played}</CustomText>
      <CustomText style={{ width: "10%" }}>{score}</CustomText>
      <CustomText weight="bold" style={{ width: "10%", textAlign: "right" }}>
        {points}
      </CustomText>
    </View>
  );
};
