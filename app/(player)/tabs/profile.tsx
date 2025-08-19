import Header from "@/components/player/Header";
import OnlyFinishedMatchForPlayers from "@/components/player/OnlyFinishedMatchForPlayers";
import PlayerInfoBox from "@/components/player/PlayerInfoBox";
import ProfilePlayerCard from "@/components/player/ProfilePlayerCard";
import ProfilePlayerCTA from "@/components/player/ProfilePlayerCta";
import ProfilePlayerDescription from "@/components/player/ProfilePlayerDescription";
import ProfilePlayerMatchStats from "@/components/player/ProfilePlayerMatchStats";
import AppSafeAreaView from "@/components/shared/AppSafeAreaView";
import Navigation from "@/components/shared/Navigation";
import { ROUTES } from "@/constants/routes";
import { RootState } from "@/store/store";
import { useUser } from "@clerk/clerk-expo";
import {
  AntDesign,
  Ionicons,
  MaterialCommunityIcons,
  MaterialIcons,
} from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Image, ScrollView, View } from "react-native";
import { useSelector } from "react-redux";

export default function PlayerProfile() {
  const player = useSelector((state: RootState) => state.player);
  const { user } = useUser();

  const router = useRouter()

  const heightToString = player?.height?.toString();

  return (
    <AppSafeAreaView bgColor="#F0F0F0">
      <Header>
        <Navigation
          notificationsRoute={ROUTES.PLAYER_NOTIFICATIONS}
          menuRoute={ROUTES.PLAYER_MENU}
        />
        {/* stari nacin prikazivanja */}
        {/* <PlayerHeaderInfoSection />
        <ProgressBar /> */}
      </Header>

      <ScrollView
        contentContainerStyle={{ paddingTop: 100, paddingBottom: 30 }}
        showsVerticalScrollIndicator={false}
      >
        <ProfilePlayerCard
          full_name={player.full_name!}
          score={player.score!}
          profile_image={player.profile_image!}
        />
        <ProfilePlayerMatchStats
          matches_played={player.matches_played}
          matches_won={player.matches_won}
        />
        <ProfilePlayerCTA
          title="Vaša aktivnost"
          onPress={() =>router.push("/(player)/(_menu)/activity")}
        />
        <ProfilePlayerDescription
          location={player.location!}
          dob={player.dob!}
        />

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
            title={player.preferred_hand!}
            subtitle="Dominanta ruka"
          />
          <PlayerInfoBox
            title={heightToString || ""}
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
            title={player.preferred_play_time!}
            subtitle="Preferirani termin"
          />
          <PlayerInfoBox
            title={player.preferred_match_type!}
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
                style={{
                  width: 50,
                  height: 50,
                }}
              />
            }
            title={player.favorite_surface!}
            subtitle="Preferirana podloga"
          />

          <PlayerInfoBox
            title={player.fitness_level!}
            subtitle="Fizička spremnost"
            icon={<Ionicons name="fitness-sharp" size={50} color="#cecece" />}
          />
        </View>

        <OnlyFinishedMatchForPlayers playerId={user?.id!} />
      </ScrollView>
    </AppSafeAreaView>
  );
}
