import AppSafeAreaView from "@/components/shared/AppSafeAreaView";
import GoBackMain from "@/components/shared/GoBackMain";
import SelectTournamentBox from "@/components/shared/tournaments/SelectTournamentBox";
import { RootState } from "@/store/store";
import { setTournament } from "@/store/tournament";
import { supabase } from "@/utils/supabase";
import { AntDesign, MaterialCommunityIcons } from "@expo/vector-icons";
import { useQuery } from "@tanstack/react-query";
import { useRouter } from "expo-router";
import { ScrollView } from "react-native";
import { useDispatch, useSelector } from "react-redux";

const fetchClubTournaments = async (adminId: string) => {
  const { data, error } = await supabase
    .from("tournaments")
    .select(
      `
      *,
      tournament_participants (id)
    `
    )
    .eq("admin_id", adminId);

  if (error) {
    throw new Error(error.message);
  }

  return data;
};

const SelectTournament = () => {
  // znaci ovde vucem sve turnire za jedan klub, je l tako
  // i takodje ovde imaju mogucnost da naprave nov turnir uvek.

  const admin = useSelector((state: RootState) => state.admin);

  const {
    data: tournaments,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["tournaments"],
    queryFn: () => fetchClubTournaments(admin.id!),
  });

  const router = useRouter();
  const dispatch = useDispatch();

  return (
    <AppSafeAreaView>
      <GoBackMain title={"Izaberite vaš turnir"} add={false} />
      <ScrollView
        contentContainerStyle={{
          paddingBottom: 30,
          paddingHorizontal: 20,
          paddingTop: 10,
        }}
      >
        {/* ukoliko ima i bar jedan samo ovo. Ukoliko nema dodaj naslov kreirajte nov turnir pa ga vodi gde i + */}
        {tournaments &&
          tournaments.map((tournament) => {
            const icon =
              tournament.type === "group_phase" ? (
                <AntDesign name="appstore1" size={40} color="#cecece" />
              ) : (
                <MaterialCommunityIcons
                  name="tournament"
                  size={40}
                  color="#cecece"
                />
              );
            const count = tournament.tournament_participants.length || 0;

            return (
              <SelectTournamentBox
                key={tournament.id}
                title={tournament.name}
                type={tournament.type}
                start_date={tournament.start_date}
                end_date={tournament.end_date}
                icon={icon}
                count={count}
                onNext={() => {
                  router.push("/(club)/(_tournament)");
                  dispatch(setTournament(tournament.id));
                }}
              />
            );
          })}
      </ScrollView>
    </AppSafeAreaView>
  );
};

export default SelectTournament;
