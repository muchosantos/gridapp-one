import Header from "@/components/player/Header";
import OnlyFinishedMatchForPlayers from "@/components/player/OnlyFinishedMatchForPlayers";
import OnlyNewReservationsForPlayer from "@/components/player/OnlyNewReserationsForPlayer";
import PlayerHeaderInfoSection from "@/components/player/PlayerHeaderSection";
import ProgressBar from "@/components/player/ProgressBar";
import AppSafeAreaView from "@/components/shared/AppSafeAreaView";
import CustomText from "@/components/shared/CustomText";
import Navigation from "@/components/shared/Navigation";
import { ROUTES } from "@/constants/routes";
import { setPlayer } from "@/store/playerSlice";
import { supabase } from "@/utils/supabase";
import { useUser } from "@clerk/clerk-expo";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import React, { ReactNode, useEffect, useState } from "react";
import {
  ActivityIndicator,
  Dimensions,
  Image,
  ImageSourcePropType,
  Pressable,
  ScrollView,
  View,
} from "react-native";
import { useDispatch } from "react-redux";

export default function PlayerHome() {
  const { user } = useUser();
  const router = useRouter();
  const [loading, setLoading] = useState<boolean>(true);
  const dispatch = useDispatch();
  // poenta dalje jeste da ja proverim da li player ima napravljen row u tabeli players
  // ukoliko nema, saljem ga na profileCreation gde ce da unese svoje podatke i napravi taj row

  // ukoliko ima, ostavljam ga ovde i vucem njegove podatke.
  useEffect(() => {
    // provera da li je user uopste tu - ako je potrebno pojacati proveru
    if (!user) return;
    // provera da li user sa tim id-em postoji u players tabeli
    const checkIfPlayerExists = async () => {
      const { data, error } = await supabase
        .from("players")
        .select("id")
        .eq("id", user.id)
        .single();

      if (error && error.code !== "PGRST116") {
        // console.log("Supabase error:", error);
        return;
      }

      // ukoliko postoji uzimam mu podatke i dopunjem redux, i sve sto je potrebno
      if (data) {
        try {
          const cached = await AsyncStorage.getItem("player_data");
          if (cached) {
            // proveravam da li postoji u async / redux - msm da je najpametnije u asnyc
            // ukoliko postoji u async stavljam ga u redux
            const parsed = JSON.parse(cached);
            dispatch(setPlayer(parsed));
            // console.log("Player učitan iz AsyncStorage");
            return;
          } else {
            // console.log("nema ga u AsyncStorage zovi bazu");
            // ukoliko ne postoji u async =>>
            // fetch user
            const { data, error } = await supabase
              .from("players")
              .select("*")
              .eq("id", user.id)
              .single();
            // provrea greske pri fetchu
            if (error || !data) {
              // console.log("Greška pri fetchovanju playera:", error);
              return;
            }

            // ukoliko ne postoji greska
            // stavljam ga u async i redux
            dispatch(setPlayer(data));
            await AsyncStorage.setItem("player_data", JSON.stringify(data));
            // console.log("Player ucitan iz baze");
          }
        } catch (error) {
          // console.log("Greska pri pozivanju sa baze. ", error);
        }
      } else {
        router.replace("/(profileCreation)");
      }
    };

    checkIfPlayerExists();
    setLoading(false);
  }, [user, setLoading, router, dispatch]);


  return (
    <AppSafeAreaView bgColor={loading ? "#05003F" : "#F0F0F0"}>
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
          <ActivityIndicator size="large" color="#C3D82E" />
        </View>
      )}

      {!loading && (
        <>
          <Header>
            <Navigation
              notificationsRoute={ROUTES.PLAYER_NOTIFICATIONS}
              menuRoute={ROUTES.PLAYER_MENU}
            />
            <PlayerHeaderInfoSection />
            <ProgressBar />
          </Header>

          <ScrollView
            contentContainerStyle={{
              paddingTop: 230,
              paddingBottom: 30,
            }}
            showsVerticalScrollIndicator={false}
          >
            <View style={{ gap: 15, marginBottom: 40, paddingHorizontal: 20 }}>
              <HomeMainBox
                onPress={() => router.push("/(player)/clubs")}
                title="Rezervišite termin"
                description="Pogledajte listu klubova i slobodne termine"
                source={require("./../../../assets/images/reservation.jpg")}
                icon={<Ionicons name="bookmarks" size={18} color="#BC7039" />}
              />
              <HomeMainBox
                onPress={() => router.push("/(player)/selectTournament")}
                title="Turniri"
                description="Aktuelni turniri na platformi."
                source={require("./../../../assets/images/tour.jpg")}
                icon={
                  <MaterialCommunityIcons
                    name="tournament"
                    size={18}
                    color="#3053D7"
                  />
                }
              />
            </View>

            <OnlyNewReservationsForPlayer />
            <OnlyFinishedMatchForPlayers playerId={user?.id!} />
          </ScrollView>
        </>
      )}
    </AppSafeAreaView>
  );
}

interface HomeMainBoxProps {
  title: string;
  description: string;
  source: ImageSourcePropType;
  onPress: () => void;
  icon: ReactNode;
}

const HomeMainBox = ({
  title,
  description,
  source,
  onPress,
  icon,
}: HomeMainBoxProps) => {
  return (
    <Pressable
      style={{
        backgroundColor: "#fff",
        borderRadius: 10,
        flexDirection: "row",
        padding: 5,
        alignItems: "center",
      }}
      onPress={() => onPress()}
    >
      <View
        style={{
          width: 140,
          height: 100,
          backgroundColor: "#cecece",
          borderRadius: 10,
          overflow: "hidden", // da slika i ikonice ne štrče
          position: "relative", // ključ za absolute pozicioniranje unutar
        }}
      >
        <Image
          style={{
            width: 140,
            height: 100,
            resizeMode: "cover",
          }}
          source={source}
        />
        <View
          style={{
            position: "absolute",
            top: 8,
            left: 8,
            backgroundColor: "#fff",
            padding: 8,
            borderRadius: 100,
          }}
        >
          {icon}
        </View>
      </View>

      <View style={{ flex: 1, paddingHorizontal: 5, marginLeft: 5 }}>
        <CustomText weight="bold" style={{ fontSize: 18, letterSpacing: -0.5 }}>
          {title}
        </CustomText>
        <CustomText weight="light" style={{ fontSize: 12 }}>
          {description}
        </CustomText>
      </View>
    </Pressable>
  );
};
