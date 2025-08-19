import AdminHeaderInfoSection from "@/components/club/AdminHeaderSection";
import Header from "@/components/club/Header";
import AppSafeAreaView from "@/components/shared/AppSafeAreaView";
import CustomText from "@/components/shared/CustomText";
import Navigation from "@/components/shared/Navigation";
import { ROUTES } from "@/constants/routes";
import { RootState } from "@/store/store";
import {
  AntDesign,
  Ionicons,
  MaterialIcons
} from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { ReactNode } from "react";
import { DimensionValue, Pressable, ScrollView, View } from "react-native";
import { useSelector } from "react-redux";

const Club = () => {
  const admin = useSelector((state: RootState) => state.admin);

  const router = useRouter();
  return (
    <AppSafeAreaView>
      <Header cover_image={admin?.cover_image!}>
        <Navigation
          notificationsRoute={ROUTES.ADMIN_NOTIFICATIONS}
          menuRoute={ROUTES.ADMIN_MENU}
        />
        <AdminHeaderInfoSection
          profile_image={admin?.profile_image!}
          name={admin?.name!}
          location={admin?.location!}
        />
      </Header>

      <ScrollView
        showsVerticalScrollIndicator={false}
        style={{ paddingTop: 200, paddingHorizontal: 20 }}
      >
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            marginBottom: 8,
          }}
        >
          {/* <ClubBox
            title="Tereni"
            subtitle="Tereni na raspolaganju."
            icon={
              <MaterialCommunityIcons
                name="home-lightning-bolt"
                size={40}
                color="#cecece"
              />
            }
            onPress={() => console.log("hi")}
            width={"49%"}
          /> */}

          <ClubBox
            title="Turniri"
            subtitle="Turniri u vašem klubu."
            icon={<Ionicons name="trophy" size={40} color="#cecece" />}
            onPress={() => router.push("/(club)/selectTournament")}
            width={"100%"}
          />
        </View>
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            marginBottom: 8,
          }}
        >
          <ClubBox
            title="Rezervacije"
            subtitle="Istorija rezervacija."
            icon={<Ionicons name="bookmarks" size={40} color="#cecece" />}
            onPress={() => router.push("/(club)/(_menu)/reservationsHistory")}
            width={"49%"}
          />
          <ClubBox
            title="Mečevi"
            subtitle="Istorija mečeva"
            icon={<MaterialIcons name="history" size={40} color="#cecece" />}
            onPress={() => router.push("/(club)/(_menu)/matchHistory")}
            width={"49%"}
          />
        </View>

        {/* to ih trenutno ne interesuje. ali mogu da napravim isto kao iza player-a i to je to. */}
        <View style={{ marginBottom: 30 }}>
          <ClubBox
            title="Globalna dešavanja"
            subtitle="Istražite dešavanja na platformi. Igrače i druge klubove."
            icon={<AntDesign name="find" size={40} color="#cecece" />}
            onPress={() => router.push("/(club)/explore")}
            width={"100%"}
          />
        </View>
      </ScrollView>
    </AppSafeAreaView>
  );
};

export default Club;

interface ClubBoxProps {
  icon: ReactNode;
  title: string;
  subtitle: string;
  onPress: () => void;
  width: DimensionValue;
}

const ClubBox = ({ icon, title, subtitle, onPress, width }: ClubBoxProps) => {
  return (
    <Pressable
      onPress={onPress}
      style={{
        backgroundColor: "#fff",
        borderRadius: 20,
        padding: 20,
        width: width,
      }}
    >
      {icon}
      <View>
        <CustomText
          weight="bold"
          style={{ fontSize: 20, marginTop: 20, letterSpacing: -1 }}
        >
          {title}
        </CustomText>
        <CustomText
          weight="light"
          style={{ fontSize: 12, letterSpacing: -0.5, color: "#7A7A7A" }}
        >
          {subtitle}
        </CustomText>
      </View>
    </Pressable>
  );
};
