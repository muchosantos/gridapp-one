import LastTenMatchBox from "@/components/club/boxes/LastTenMatchBox";
import AppSafeAreaView from "@/components/shared/AppSafeAreaView";
import GoBackSecondary from "@/components/shared/GoBackSecondary";
import NoMatches from "@/components/shared/match/NoMatches";
import { fetchAllMatchesForClub } from "@/helpers/reusable";
import { useUser } from "@clerk/clerk-expo";
import { useQuery } from "@tanstack/react-query";
import React from "react";
import { ActivityIndicator, Dimensions, ScrollView, View } from "react-native";

const MatchHistory = () => {
  const { user } = useUser();

  const {
    data: allMatches = [], // default prazna lista
    isLoading,
    error,
  } = useQuery({
    queryKey: ["allMatchesClubHistory", user?.id],
    queryFn: () => fetchAllMatchesForClub(user?.id!),
    enabled: !!user?.id, // poziva se samo ako postoji userId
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

      {!isLoading && !error && (
        <>
          <GoBackSecondary
            title="Istorija mečeva"
            resetState={false}
            showSave={false}
            padding
          />

          <ScrollView
            contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 30 }}
          >
            {allMatches.length === 0 ? (
              <NoMatches />
            ) : (
              allMatches.map((item) => (
                <View key={item.id}>
                  <LastTenMatchBox item={item} width />
                </View>
              ))
            )}
          </ScrollView>
        </>
      )}
    </AppSafeAreaView>
  );
};

export default MatchHistory;
