import Header from "@/components/player/Header";
import AppSafeAreaView from "@/components/shared/AppSafeAreaView";
import CustomText from "@/components/shared/CustomText";
import GoBackSecondary from "@/components/shared/GoBackSecondary";
import ReservationPlayer from "@/components/shared/reservation/ReservationPlayer";
import SearchInput from "@/components/shared/SearchInput";
import { calculateWinPercentage } from "@/helpers/reusable";
import { setMatch } from "@/store/matchSlice";
import { RootState } from "@/store/store";
import { supabase } from "@/utils/supabase";
import { AntDesign } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, Dimensions, ScrollView, View } from "react-native";
import { useDispatch, useSelector } from "react-redux";

interface Player {
  id: string;
  full_name: string;
  profile_image: string;
  score: number;
  preferred_hand: string;
  favorite_surface: string;
  location: string;
  height: number;
  fitness_level: string;
  matches_played: number;
  matches_won: number;
}

const Search = () => {
  const [players, setPlayers] = useState<Player[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  const player = useSelector((state: RootState) => state.player);
  const match = useSelector((state: RootState) => state.match);
  const dispatch = useDispatch();
  const router = useRouter();

  useEffect(() => {
    const fetchPlayers = async () => {
      const { data, error } = await supabase
        .from("players")
        .select(
          "id, full_name, profile_image, score, preferred_hand, favorite_surface, location, height, fitness_level, matches_played, matches_won"
        )
        .not("id", "eq", player.id);

      if (error) {
        console.error("Greška:", error);
      } else {
        setPlayers(data);
      }

      setLoading(false);
    };

    fetchPlayers();
  }, [player.id]);

  // ovo sam ja sjebo, zato sto sam totalno zaboravio i slao sam korisnika na losiji screen, tamo gde je predvidjeno da se samo rival ubaci unuatr redux-a. A onda slanje svega krece od proslog screen-a. Ovde je samo da bi ja fetchovao igrace i ubacio u reservation state
  // ove funkcije su za druge stvari - odnosno za naknadno ubacivanje rivala

  const filteredPlayers = players.filter((p) =>
    p.full_name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const addRivalToReservationDb = async (
    reservationId: string,
    rivalId: string
  ) => {
    const { error } = await supabase
      .from("reservations")
      .update({ rival_id: rivalId })
      .eq("id", reservationId);

    if (error) {
      console.log("Ubacivanje rivala u reservations nije uspelo", error);
      return null;
    }
  };

  const sendNotificationToRival = async (
    reservationId: string,
    rivalId: string
  ) => {
    const { error } = await supabase.from("reservation_receipts").insert({
      reservation_id: reservationId,
      user_id: rivalId,
      read: false,
      type: "new_reservation",
    });

    if (error) {
      console.log("Slanje notifikacije rivalu nije uspelo", error);
    }
  };

  const handleAddRival = async (player: Player) => {
    const rivalObj = {
      full_name: player.full_name,
      id: player.id,
      score: player.score,
      image: player.profile_image,
      hand: player.preferred_hand,
      height: player.height,
      surface: player.favorite_surface,
      fitness: player.fitness_level,
      location: player.location,
      winRate: calculateWinPercentage(
        player.matches_played,
        player.matches_won
      ),
    };

    const reservationId = match.reservation_id;

    try {
      await addRivalToReservationDb(reservationId!, rivalObj.id);
      await sendNotificationToRival(reservationId!, rivalObj.id);
      dispatch(setMatch({ rival: rivalObj }));
      router.back();
    } catch (error) {
      console.log("Proces nije uspeo", error);
    }
  };

  return (
    <AppSafeAreaView>
      {loading && (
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
          <ActivityIndicator size="large" color="#2F52D5" />
        </View>
      )}
      {!loading && (
        <>
          <Header>
            <GoBackSecondary
              resetState={false}
              color={true}
              showSave={false}
              title={""}
            />
            <View>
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
                Pretražite igrače
              </CustomText>
              <SearchInput value={searchQuery} onChangeText={setSearchQuery} />
            </View>
          </Header>

          <ScrollView
            showsVerticalScrollIndicator={false}
            style={{ paddingTop: 180, paddingHorizontal: 20 }}
          >
            {filteredPlayers.map((player, i) => (
              <ReservationPlayer
                title={""}
                name={player.full_name}
                border={true}
                score={player.score}
                image={player.profile_image}
                key={i}
                onPress={() => handleAddRival(player)}
                icon={<AntDesign name="plus" size={24} color="black" />}
                showIcon={true}
              />
            ))}
          </ScrollView>
        </>
      )}
    </AppSafeAreaView>
  );
};

export default Search;
