import AdminHeaderInfoSection from "@/components/club/AdminHeaderSection";
import AdminReservations from "@/components/club/AdminReservations";
import LastTenMatchesForClub from "@/components/club/boxes/LastTenMatchesForClub";
import LastTenReservationBox from "@/components/club/boxes/LastTenReservationBox";
import LastTenTraininsForClub from "@/components/club/boxes/LastTenTrainingsForClub";
import Header from "@/components/club/Header";
import AppSafeAreaView from "@/components/shared/AppSafeAreaView";
import CustomText from "@/components/shared/CustomText";
import Navigation from "@/components/shared/Navigation";
import { ROUTES } from "@/constants/routes";
import { fetchLastTenInProgressForClub } from "@/helpers/reusable";
import { setAdmin } from "@/store/adminSlice";
import { RootState } from "@/store/store";
import { supabase } from "@/utils/supabase";
import { useClerk, useUser } from "@clerk/clerk-expo";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useQuery } from "@tanstack/react-query";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Dimensions,
  FlatList,
  ScrollView,
  View,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";

export default function AdminHome() {
  const [loading, setLoading] = useState<boolean>(true);
  const { user } = useUser();
  const router = useRouter();
  const dispatch = useDispatch();

  // ukoliko ima, ostavljam ga ovde i vucem njegove podatke.
  useEffect(() => {
    // provera da li je user uopste tu - ako je potrebno pojacati proveru
    if (!user) return;
    // provera da li user sa tim id-em postoji u players tabeli
    const checkIfAdminExists = async () => {
      const { data, error } = await supabase
        .from("admins")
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
          const cached = await AsyncStorage.getItem("admin_data");
          if (cached) {
            // proveravam da li postoji u async / redux - msm da je najpametnije u asnyc
            // ukoliko postoji u async stavljam ga u redux
            const parsed = JSON.parse(cached);
            dispatch(setAdmin(parsed));
            // console.log("Admin učitan iz AsyncStorage");
            return;
          } else {
            // console.log("nema ga u AsyncStorage zovi bazu");
            // ukoliko ne postoji u async =>>
            // fetch user
            const { data, error } = await supabase
              .from("admins")
              .select("*")
              .eq("id", user.id)
              .single();
            // provrea greske pri fetchu
            if (error || !data) {
              // console.log("Greška pri fetchovanju admina:", error); 
              return;
            }

            // ukoliko ne postoji greska
            // stavljam ga u async i redux
            dispatch(setAdmin(data));
            await AsyncStorage.setItem("admin_data", JSON.stringify(data));
            // console.log("Admin ucitan iz baze"); 
          }
        } catch (error) {
          // console.log("Greska pri pozivanju sa baze. ", error); 
        }
      }
    };

    checkIfAdminExists();
    setLoading(false);
  }, [user, setLoading, router, dispatch]);

  const admin = useSelector((state: RootState) => state.admin);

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
          <Header cover_image={admin?.cover_image!}>
            <Navigation
              notificationsRoute={ROUTES.ADMIN_NOTIFICATIONS}
              menuRoute={ROUTES.ADMIN_MENU}
            />
            <AdminHeaderInfoSection
              name={admin?.name!}
              location={admin?.location!}
              profile_image={admin?.profile_image!}
            />
          </Header>

          {/* sada ovde treba scroll view, i onda prikazujem rezervacije odmah ovde. */}
          <ScrollView
            contentContainerStyle={{
              paddingTop: 180,
              paddingBottom: 30,
            }}
            showsVerticalScrollIndicator={false}
          >
            <AdminReservations adminId={user?.id!} />

            {/* povuci zadnjih 10 rezervacija iz kluba */}
            <LastTenReservationsForClub />
            <LastTenMatchesForClub adminId={user?.id!} />
            <LastTenTraininsForClub adminId={user?.id!} />
          </ScrollView>
        </>
      )}
    </AppSafeAreaView>
  );
}

const LastTenReservationsForClub = () => {
  const { user } = useClerk();
  const router = useRouter();
  const adminId = user?.id;

  const {
    data: reservations,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["lastTenInProgressForClub", adminId],
    queryFn: () => fetchLastTenInProgressForClub(adminId!),
    enabled: !!adminId,
  });

  return (
    <View style={{ marginVertical: 30 }}>
      {reservations?.length !== 0 && (
        <HomeMainTitle
          title="Rezervacije"
          subtitle="Poslednjih 10 rezervisanih termina"
        />
      )}
      <FlatList
        data={reservations}
        keyExtractor={(item) => item.id.toString()} // koristimo id umesto item.toString()
        renderItem={({ item }) => (
          <LastTenReservationBox
            handleNext={() => router.push("/(club)/(_match)/match")}
            item={item}
          />
        )}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ gap: 20, paddingHorizontal: 20 }}
      />
    </View>
  );
};

interface HomeMainTitleProps {
  title: string;
  subtitle: string;
}

const HomeMainTitle = ({ title, subtitle }: HomeMainTitleProps) => {
  return (
    <View style={{ paddingHorizontal: 20 }}>
      <CustomText weight="bold" style={{ fontSize: 22, letterSpacing: -0.5 }}>
        {title}
      </CustomText>
      <CustomText weight="light" style={{ fontSize: 12 }}>
        {subtitle}
      </CustomText>
    </View>
  );
};
