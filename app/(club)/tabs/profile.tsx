import AdminHeaderInfoSection from "@/components/club/AdminHeaderSection";
import AdminReservations from "@/components/club/AdminReservations";
import Header from "@/components/club/Header";
import ClubBasicInformationContainer from "@/components/club/profile/ClubBasicInformationContainer";
import TabSwitcher from "@/components/club/profile/TabSwitcher";
import AppSafeAreaView from "@/components/shared/AppSafeAreaView";
import Navigation from "@/components/shared/Navigation";
import { ROUTES } from "@/constants/routes";
import { RootState } from "@/store/store";
import { useState } from "react";
import { ScrollView, View } from "react-native";
import { useSelector } from "react-redux";

const Profile = () => {
  const [activeTab, setActiveTab] = useState<"klub" | "rezervacije">("klub");

  const admin = useSelector((state: RootState) => state.admin);
  return (
    <AppSafeAreaView>
      <Header cover_image={admin.cover_image!}>
        <Navigation
          notificationsRoute={ROUTES.ADMIN_NOTIFICATIONS}
          menuRoute={ROUTES.ADMIN_MENU}
        />
        <AdminHeaderInfoSection
          name={admin.name!}
          location={admin.location!}
          profile_image={admin.profile_image!}
        />
      </Header>
      <View style={{ paddingTop: 170 }}>
        <TabSwitcher activeTab={activeTab} onTabChange={setActiveTab} />
      </View>
      <ScrollView
        contentContainerStyle={{ paddingTop: 20, paddingBottom: 30 }}
        showsVerticalScrollIndicator={false}
      >
        {/* <View style={{ paddingHorizontal: 20, marginBottom: -30 }}>
          <BasicButton
            title="Izmenite profil"
            onPress={() => console.log("press")}
            color={"#3053D7"}
          />
        </View> */}

        {activeTab === "klub" ? (
          <ClubBasicInformationContainer admin={admin} />
        ) : (
         <View style={{ marginTop: -20 }}>
           <AdminReservations adminId={admin.id!} />
         </View>
        )}
      </ScrollView>
    </AppSafeAreaView>
  );
};

export default Profile;
