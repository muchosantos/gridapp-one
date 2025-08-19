import { supabase } from "@/utils/supabase";
import { useQuery } from "@tanstack/react-query";
import { View } from "react-native";
import ClubInformation from "../shared/clubSlots/ClubInformation";

const fetchClub = async (adminId: string) => {
  const { data, error } = await supabase
    .from("admins")
    .select("*, courts(*, court_slots(*))")
    .eq("id", adminId);

  if (error) {
    throw new Error(error.message);
  }

  return data || [];
};

interface AdminReservationsProps {
  adminId: string;
}
const AdminReservations = ({ adminId }: AdminReservationsProps) => {
  const {
    data: club,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["club"],
    queryFn: () => fetchClub(adminId),
    refetchInterval: 60_000,
  });

  return (
    <View>
      {!isLoading && (
        <ClubInformation
          showHeaderImage={false}
          club={club![0]}
          dropdown={true}
        />
      )}
    </View>
  );
};

export default AdminReservations;
