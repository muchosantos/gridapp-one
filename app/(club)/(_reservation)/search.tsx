import Header from "@/components/player/Header";
import AppSafeAreaView from "@/components/shared/AppSafeAreaView";
import CustomText from "@/components/shared/CustomText";
import GoBackSecondary from "@/components/shared/GoBackSecondary";
import ReservationPlayer from "@/components/shared/reservation/ReservationPlayer";
import SearchInput from "@/components/shared/SearchInput";
import { setReservation } from "@/store/reservationSlice";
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
}

const Search = () => {
  const [players, setPlayers] = useState<Player[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  const reservation = useSelector((state: RootState) => state.reservation);
  const dispatch = useDispatch();
  const router = useRouter();

  useEffect(() => {
    const fetchPlayers = async () => {
      const { data, error } = await supabase
        .from("players")
        .select("id, full_name, profile_image, score");

      if (error) {
        console.error("Greška:", error);
      } else {
        setPlayers(data);
      }

      setLoading(false);
    };

    fetchPlayers();
  }, [reservation]);

  // ovo sam ja sjebo, zato sto sam totalno zaboravio i slao sam korisnika na losiji screen, tamo gde je predvidjeno da se samo rival ubaci unuatr redux-a. A onda slanje svega krece od proslog screen-a. Ovde je samo da bi ja fetchovao igrace i ubacio u reservation state
  // ove funkcije su za druge stvari - odnosno za naknadno ubacivanje rivala

  const filteredPlayers = players.filter((p) => {
    // prvo da li ime sadrži searchQuery
    const matchesSearch = p.full_name.toLowerCase().includes(searchQuery.toLowerCase());
  
    // ako postoji reservation.player.id, izuzmi tog igrača iz rezultata
    const excludeCurrentPlayer = reservation.player?.id ? p.id !== reservation.player.id : true;
  
    return matchesSearch && excludeCurrentPlayer;
  });
  const addPlayerToState = (player: Player) => {
    if (!reservation.player?.id) {
      dispatch(
        setReservation({
          player: {
            name: player.full_name,
            id: player.id,
            score: player.score,
            image: player.profile_image,
          },
        })
      );
    } else {
      dispatch(
        setReservation({
          rival: {
            name: player.full_name,
            id: player.id,
            score: player.score,
            image: player.profile_image,
          },
        })
      );
    }

    router.back();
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
                onPress={() => addPlayerToState(player)}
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
