import AppSafeAreaView from "@/components/shared/AppSafeAreaView";
import CustomText from "@/components/shared/CustomText";
import GoBackSecondary from "@/components/shared/GoBackSecondary";
import NoMatches from "@/components/shared/match/NoMatches";
import {
  fetchAllTournamentMatches,
  formatSimpleDate,
  shortenName,
} from "@/helpers/reusable";
import { setMatch } from "@/store/matchSlice";
import { useQuery } from "@tanstack/react-query";
import { useRouter } from "expo-router";
import React from "react";
import {
  ActivityIndicator,
  Dimensions,
  Image,
  Pressable,
  ScrollView,
  View,
} from "react-native";
import { useDispatch } from "react-redux";

const Tournament = () => {
  // ovde sada trebam da povucem sve rezervacije koje su Turnir liga ili kako vec

  const {
    data: matches = [],
    isLoading,
    error,
  } = useQuery({
    queryKey: ["tournamentMatches"],
    queryFn: () => fetchAllTournamentMatches(), // query se poziva samo ako playerId postoji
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
            title="Rezultati"
            padding
            resetState={false}
            showSave={false}
          />
          <ScrollView
            contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 30 }}
            showsVerticalScrollIndicator={false}
          >
            {/* razmislicu da li samo gotove meceve ili i naredne, ali videcu vec, ovde samo zavisi od fetch-a */}
            {matches.length === 0 ? (
              <NoMatches />
            ) : (
              matches.map((item) => (
                <View key={item.id}>
                  <TourScheduleMatchBox item={item} />
                </View>
              ))
            )}
          </ScrollView>
        </>
      )}
    </AppSafeAreaView>
  );
};

export default Tournament;

interface TourScheduleMatchBoxProps {
  item: any;
}
const TourScheduleMatchBox = ({ item }: TourScheduleMatchBoxProps) => {
  const dispatch = useDispatch();
  const router = useRouter();
  const slots = item?.reservation_slots?.map((rs: any) => rs.slot) || [];
  const firstSlot = slots[0];
  const lastSlot = slots[slots.length - 1];
  const timeRange =
    firstSlot && lastSlot
      ? `${firstSlot.start_time} - ${lastSlot.end_time}`
      : "Nepoznato vreme";

  const playerWinner = item.winner === item.player.id;
  const rivalWinner = item.winner === item.rival.id;

  const playerResult = item.result?.[item.player.id] ?? null;
  const rivalResult = item.rival?.id
    ? item.result?.[item.rival.id] ?? null
    : null;

  const handlePressBox = () => {
    dispatch(setMatch({ reservation_id: item.id }));

    router.push("/(player)/(_match)/match");

    // stavi u redux, match redux i preusmeri na match
  };

  return (
    <Pressable
      onPress={() => handlePressBox()}
      style={{
        padding: 10,
        marginBottom: 20,
        backgroundColor: "#fff",
        borderRadius: 10,
      }}
    >
      <View>
        <CustomText style={{ fontSize: 10, textAlign: "center" }}>
          {formatSimpleDate(item.date)}
        </CustomText>
      </View>
      <View style={{ flexDirection: "row", marginVertical: 10 }}>
        {/* prvi igrac */}
        <View
          style={{
            width: "50%",
            flexDirection: "row",

            alignItems: "center",
            gap: 10,
          }}
        >
          <Image
            style={{
              width: 60,
              height: 60,
              borderRadius: 1000,
              backgroundColor: "#cecece",
              borderWidth: playerWinner ? 3 : 0,
              borderColor: "#2F52D5",
            }}
            source={{ uri: item.player.profile_image }}
          />

          <View
            style={{
              flexDirection: "row",
              gap: 20,
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <CustomText style={{ fontSize: 16 }}>
              {shortenName(item.player.full_name)}
            </CustomText>
            <CustomText style={{ fontSize: 40 }}>{playerResult}</CustomText>
          </View>
        </View>

        {/* drugi igrac */}
        <View
          style={{
            width: "50%",
            flexDirection: "row",
            justifyContent: "flex-end",
            alignItems: "center",
            gap: 10,
          }}
        >
          <View
            style={{
              flexDirection: "row",
              gap: 20,
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <CustomText style={{ fontSize: 40 }}>{rivalResult}</CustomText>
            <CustomText style={{ fontSize: 16 }}>
              {shortenName(item.rival.full_name)}
            </CustomText>
          </View>

          <Image
            style={{
              width: 60,
              height: 60,
              borderRadius: 1000,
              backgroundColor: "#cecece",
              borderWidth: rivalWinner ? 3 : 0,
              borderColor: "#2F52D5",
            }}
            source={{ uri: item.rival.profile_image }}
          />
        </View>
      </View>
      <View>
        <CustomText style={{ fontSize: 10, textAlign: "center" }}>
          {timeRange}
        </CustomText>
      </View>
    </Pressable>
  );
};
