import OnlyFinishedMatchForPlayers from "@/components/player/OnlyFinishedMatchForPlayers";
import PlayerInfoBox from "@/components/player/PlayerInfoBox";
import ProfilePlayerCard from "@/components/player/ProfilePlayerCard";
import ProfilePlayerDescription from "@/components/player/ProfilePlayerDescription";
import ProfilePlayerMatchStats from "@/components/player/ProfilePlayerMatchStats";
import AppSafeAreaView from "@/components/shared/AppSafeAreaView";
import CustomText from "@/components/shared/CustomText";
import GoBackSecondary from "@/components/shared/GoBackSecondary";
import { fetchSinglePlayer } from "@/helpers/reusable";
import {
  AntDesign,
  Ionicons,
  MaterialCommunityIcons,
  MaterialIcons,
} from "@expo/vector-icons";
import { useQuery } from "@tanstack/react-query";
import { useLocalSearchParams } from "expo-router";
import React from "react";
import { Image, ScrollView, View } from "react-native";

const PlayerProfile = () => {
  const { id } = useLocalSearchParams<{ id: string }>();

  // Ako nema id-a, odmah vrati fallback UI
  // if (!id) {
  //   return (
  //     <AppSafeAreaView>
  //       <CustomText>Player ID not found</CustomText>
  //     </AppSafeAreaView>
  //   );
  // }

  const {
    data: user,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["fetchSinglePlayer", id],
    queryFn: () => fetchSinglePlayer(id),
    enabled: !!id,
  });

  // Ako user ne postoji ili je prazan niz
  const player = user && user.length > 0 ? user[0] : null;

  if (isLoading) {
    return (
      <AppSafeAreaView>
        <CustomText>Loading...</CustomText>
      </AppSafeAreaView>
    );
  }

  if (!player) {
    return (
      <AppSafeAreaView>
        <CustomText>Player not found</CustomText>
      </AppSafeAreaView>
    );
  }

  const heightToString = player.height?.toString() || "";

  return (
    <AppSafeAreaView>
      <GoBackSecondary padding resetState={false} title="" showSave={false} />

      <ScrollView
        contentContainerStyle={{ paddingTop: 0, paddingBottom: 30 }}
        showsVerticalScrollIndicator={false}
      >
        <ProfilePlayerCard
          full_name={player.full_name}
          score={player.score}
          profile_image={player.profile_image}
        />
        <ProfilePlayerMatchStats
          matches_played={player.matches_played}
          matches_won={player.matches_won}
        />
        {/* <ProfilePlayerCTA /> */}
        <ProfilePlayerDescription location={player.location} dob={player.dob} />

        <View
          style={{
            paddingHorizontal: 20,
            marginTop: 40,
            flexDirection: "row",
            justifyContent: "space-between",
          }}
        >
          <PlayerInfoBox
            icon={<Ionicons name="hand-right" size={50} color="#cecece" />}
            title={player.preferred_hand}
            subtitle="Dominanta ruka"
          />
          <PlayerInfoBox
            title={heightToString}
            subtitle="Visina"
            icon={
              <MaterialCommunityIcons
                name="human-male-height"
                size={50}
                color="#cecece"
              />
            }
          />
        </View>

        <View
          style={{
            paddingHorizontal: 20,
            marginTop: 15,
            flexDirection: "row",
            justifyContent: "space-between",
          }}
        >
          <PlayerInfoBox
            icon={<AntDesign name="clockcircle" size={50} color="#cecece" />}
            title={player.preferred_play_time}
            subtitle="Preferirani termin"
          />
          <PlayerInfoBox
            title={player.preferred_match_type}
            subtitle="Preferirani tip meča"
            icon={
              <MaterialIcons name="sports-tennis" size={50} color="#cecece" />
            }
          />
        </View>

        <View
          style={{
            paddingHorizontal: 20,
            marginTop: 15,
            flexDirection: "row",
            justifyContent: "space-between",
            marginBottom: 30,
          }}
        >
          <PlayerInfoBox
            icon={
              <Image
                resizeMode="contain"
                source={require("../../../assets/icons/claycourt.png")}
                style={{ width: 50, height: 50 }}
              />
            }
            title={player.favorite_surface}
            subtitle="Preferirana podloga"
          />
          <PlayerInfoBox
            title={player.fitness_level}
            subtitle="Fizička spremnost"
            icon={<Ionicons name="fitness-sharp" size={50} color="#cecece" />}
          />
        </View>

        <OnlyFinishedMatchForPlayers playerId={player.id} />
      </ScrollView>
    </AppSafeAreaView>
  );
};

export default PlayerProfile;
