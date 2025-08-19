import Header from "@/components/player/Header";
import AppSafeAreaView from "@/components/shared/AppSafeAreaView";
import ClubHeader from "@/components/shared/clubSlots/ClubHeader";
import CustomText from "@/components/shared/CustomText";
import Navigation from "@/components/shared/Navigation";
import ScoreBox from "@/components/shared/ScoreBox";
import SearchInput from "@/components/shared/SearchInput";

import { ROUTES } from "@/constants/routes";
import { fetchClubsForSearch, fetchPlayersForSearch } from "@/helpers/reusable";
import { useUser } from "@clerk/clerk-expo";
import { useQuery } from "@tanstack/react-query";
import { useRouter } from "expo-router";
import { useMemo, useState } from "react";
import {
  Image,
  LayoutAnimation,
  Platform,
  Pressable,
  ScrollView,
  UIManager,
  View,
} from "react-native";

// Omogući animacije na Androidu
if (
  Platform.OS === "android" &&
  UIManager.setLayoutAnimationEnabledExperimental
) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

export default function PlayerExplore() {
  const [search, setSearch] = useState("");
  const [showAll, setShowAll] = useState(false);

  const {user} = useUser()

  const { data: players, isLoading } = useQuery({
    queryKey: ["fetchPlayersForSearch"],
    queryFn: () => fetchPlayersForSearch(user?.id!),
  });

  const visiblePlayers = useMemo(() => {
    if (!players) return [];

    if (search.trim() === "") {
      // inicijalno: prvih 10 ili svi ako je kliknuto "Pogledajte sve"
      return showAll ? players : players.slice(0, 10);
    }

    // kad korisnik kuca: pretraži celu listu
    return players.filter((p) =>
      p.full_name.toLowerCase().includes(search.toLowerCase())
    );
  }, [players, search, showAll]);

  const handleToggleShowAll = () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setShowAll((prev: any) => !prev);
  };

  return (
    <AppSafeAreaView bgColor="#fff">
      <Header>
        <Navigation
          notificationsRoute={ROUTES.PLAYER_NOTIFICATIONS}
          menuRoute={ROUTES.PLAYER_MENU}
        />
        <View style={{ marginTop: 20 }}>
          <CustomText
            weight="bold"
            style={{ color: "#fff", fontSize: 22, letterSpacing: -1 }}
          >
            Pretraga
          </CustomText>
          <CustomText
            weight="light"
            style={{ color: "#fff", fontSize: 14, letterSpacing: -0.5 }}
          >
            Ovde mozete pronaci klubove i igrače, igrati medjusobno i zakazivati
            termine.
          </CustomText>

          <SearchInput value={search} onChangeText={setSearch} />
        </View>
      </Header>

      {!isLoading && (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{
            paddingTop: 240,
            paddingHorizontal: 20,
            paddingBottom: 30,
          }}
        >
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <CustomText
              weight="bold"
              style={{ fontSize: 18, letterSpacing: -0.5 }}
            >
              Sugestirani igrači
            </CustomText>

            {visiblePlayers.length > 10 && (
              <Pressable onPress={handleToggleShowAll}>
                <CustomText weight="bold" style={{ color: "#3053D7" }}>
                  {showAll ? "Prikaži manje" : "Pogledajte sve igrače"}
                </CustomText>
              </Pressable>
            )}
          </View>

          <View style={{ marginTop: 20 }}>
            {visiblePlayers.map((player, i) => (
              <SuggestedPlayerBox
                key={player.id}
                id={player.id}
                image={player.profile_image}
                name={player.full_name}
                score={player.score}
                lastIndex={visiblePlayers.length - 1}
                ind={i}
              />
            ))}
          </View>

          <View style={{ marginTop: 40 }}>
            <CustomText
              weight="bold"
              style={{ fontSize: 18, letterSpacing: -0.5 }}
            >
              Klubovi
            </CustomText>
          </View>

          <View style={{ marginTop: 20, marginBottom: 20 }}>
            <SuggestedClubBox />
          </View>
        </ScrollView>
      )}
    </AppSafeAreaView>
  );
}

interface SuggestedPlayerBoxProps {
  lastIndex: number;
  image: string;
  name: string;
  score: number;
  ind: number;
  id: string;
}

const SuggestedPlayerBox = ({
  lastIndex,
  image,
  name,
  score,
  ind,
  id,
}: SuggestedPlayerBoxProps) => {
  const router = useRouter();
  return (
    <Pressable
      onPress={() => {
        router.push({
          pathname: "/(player)/(_playerProfile)/[id]",
          params: { id: id },
        });
      }}
      style={{
        paddingVertical: 12,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        borderBottomWidth: ind === lastIndex ? 0 : 1,
        borderBottomColor: "#cecece",
      }}
    >
      <View style={{ flexDirection: "row", gap: 8, alignItems: "center" }}>
        <Image
          source={{ uri: image }}
          style={{
            width: 60,
            height: 60,
            borderRadius: 1000,
            backgroundColor: "#cecece",
          }}
        />
        <CustomText weight="bold" style={{ fontSize: 16 }}>
          {name}
        </CustomText>
      </View>

      <ScoreBox score={score} position padding={10} font={12} />
    </Pressable>
  );
};

const SuggestedClubBox = () => {
  const { data: admins, isLoading } = useQuery({
    queryKey: ["fetchClubsForSearch"],
    queryFn: () => fetchClubsForSearch(),
  });

  const club = admins && admins[0];

  const router = useRouter();

  return (
    <View style={{ borderRadius: 10, overflow: "hidden" }}>
      {!isLoading && (
        <ClubHeader
          onPress={() => {
            router.push({
              pathname: "/(player)/(_clubProfile)/[id]",
              params: { id: club.id },
            });
          }}
          coverImage={club.cover_image}
          title={club.name}
          location={club.location}
        />
      )}
    </View>
  );
};
