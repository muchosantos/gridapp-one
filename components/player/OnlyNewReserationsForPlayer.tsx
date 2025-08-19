import { fetchReservationsForPlayer } from "@/helpers/reusable";
import { useClerk } from "@clerk/clerk-expo";
import { useQuery } from "@tanstack/react-query";
import { useRouter } from "expo-router";
import React from "react";
import { View } from "react-native";
import { FlatList } from "react-native-gesture-handler";
import LastTenReservationBox from "../club/boxes/LastTenReservationBox";
import HomeMainTitle from "../shared/HomeMainTitle";

const OnlyNewReservationsForPlayer = () => {
  const { user } = useClerk();
  const router = useRouter();

  const playerId = user?.id;

  const {
    data: reservations,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["newReservationsForPlayer", playerId],
    queryFn: () => fetchReservationsForPlayer(playerId!),
    enabled: !!playerId,
  });

  return (
    <>
      {reservations && Object.keys(reservations).length !== 0 && (
        <View style={{ marginVertical: 30 }}>
          {reservations?.length !== 0 && (
            <HomeMainTitle title="Rezervacije" subtitle="Vaše rezervacije" />
          )}
          <FlatList
            data={reservations}
            keyExtractor={(item) => item.id.toString()} // koristimo id umesto item.toString()
            renderItem={({ item }) => (
              <LastTenReservationBox
                handleNext={() => router.push("/(player)/(_match)/match")}
                item={item}
              />
            )}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ gap: 20, paddingHorizontal: 20 }}
          />
        </View>
      )}
    </>
  );
};

export default OnlyNewReservationsForPlayer;
