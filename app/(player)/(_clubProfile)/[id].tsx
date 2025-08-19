import AdminHeaderInfoSection from "@/components/club/AdminHeaderSection";
import AdminReservations from "@/components/club/AdminReservations";
import Header from "@/components/club/Header";
import ClubBasicInformationContainer from "@/components/club/profile/ClubBasicInformationContainer";
import TabSwitcher from "@/components/club/profile/TabSwitcher";
import AppSafeAreaView from "@/components/shared/AppSafeAreaView";
import GoBackSecondary from "@/components/shared/GoBackSecondary";
import { fetchSingleClub } from "@/helpers/reusable";
import { useQuery } from "@tanstack/react-query";
import { useLocalSearchParams } from "expo-router";
import React, { useState } from "react";
import {
  ActivityIndicator,
  Dimensions,
  ScrollView,
  View
} from "react-native";

const ClubProfile = () => {
  const [activeTab, setActiveTab] = useState<"klub" | "rezervacije">("klub");
  const { id } = useLocalSearchParams<{ id: string }>();

  const {
    data: user,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["fetchSingleClub", id],
    queryFn: () => fetchSingleClub(id),
    enabled: !!id,
  });

  const admin = user && user.length > 0 ? user[0] : null;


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
          <Header cover_image={admin.cover_image}>
            <GoBackSecondary
              color
              title=""
              showSave={false}
              resetState={false}
            />
            <AdminHeaderInfoSection
              profile_image={admin.profile_image}
              name={admin.name}
              location={admin.location}
            />
          </Header>
          <View style={{ paddingTop: 170 }}>
            <TabSwitcher activeTab={activeTab} onTabChange={setActiveTab} />
          </View>

          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingTop: 20, paddingBottom: 30 }}
          >
            {activeTab === "klub" ? (
              <ClubBasicInformationContainer admin={admin} />
            ) : (
              <View style={{ marginTop: -20 }}>
                <AdminReservations adminId={admin.id} />
              </View>
            )}
          </ScrollView>
        </>
      )}
    </AppSafeAreaView>
  );
};

export default ClubProfile;
