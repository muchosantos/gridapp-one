import AppSafeAreaView from "@/components/shared/AppSafeAreaView";
import ClubInformation from "@/components/shared/clubSlots/ClubInformation";
import GoBackMain from "@/components/shared/GoBackMain";
import { supabase } from "@/utils/supabase";
import { useQuery } from "@tanstack/react-query";
import React from "react";
import {
  ActivityIndicator,
  Dimensions,
  ScrollView,
  View
} from "react-native";

// ove funkcije koje sad pisem ovde sve odlaze u druge fajlove
const fetchClubs = async () => {
  const { data, error } = await supabase
    .from("admins")
    .select("*, courts(*, court_slots(*))");

  if (error) {
    throw new Error(error.message);
  }

  return data;
};

const Clubs = () => {
  const {
    data: clubs,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["clubs"],
    queryFn: fetchClubs,
    refetchInterval: 100000, // opcionalno: refetch svakih 10 sekundi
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
          <ActivityIndicator size="large" color="#cecece" />
        </View>
      )}

      {!isLoading && (
        <>
          <GoBackMain title="Rezervišite termin" />

          <ScrollView contentContainerStyle={{ paddingBottom: 30 }}>
            {clubs &&
              clubs.map((club) => (
                <ClubInformation showHeaderImage={true} key={club.id} club={club} />
              ))}
          </ScrollView>
        </>
      )}
    </AppSafeAreaView>
  );
};

export default Clubs;
