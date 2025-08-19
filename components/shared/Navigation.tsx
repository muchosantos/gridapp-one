import { supabase } from "@/utils/supabase";
import { useUser } from "@clerk/clerk-expo";
import { MaterialIcons } from "@expo/vector-icons";
import { useQuery } from "@tanstack/react-query";
import { useRouter } from "expo-router";
import { Image, Pressable, View } from "react-native";
import CustomText from "./CustomText";

export const fetchUnreadNotificationsCount = async (userId: string) => {
  const { count, error } = await supabase
    .from("reservation_receipts")
    .select("id", { count: "exact", head: true }) // samo broj redova, bez podataka
    .eq("user_id", userId)
    .eq("read", false)
    .limit(50)

  if (error) throw new Error(error.message);

  return count ?? 0;
};

interface NavigationProps {
  notificationsRoute: string;
  menuRoute: string;
}

const Navigation: React.FC<NavigationProps> = ({
  notificationsRoute,
  menuRoute,
}) => {
  const router = useRouter();
  // koristim ovde clerk zato sto u redux-u imam i player i admin sto su 2 razlicita mesta
  // a ovde uvek stoji id, jer bih morao da imam razlicite selektore onda.
  const { user } = useUser();
  const userId = user?.id;

  const {
    data: count,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["fetchBadge", userId],
    queryFn: () => fetchUnreadNotificationsCount(userId!),
    enabled: !!userId,
  });


  return (
    <View
      style={{
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingTop:20
      }}
    >
      <View style={{ flexDirection: "row", alignItems: "center", gap: 5 }}>
        <Image
          source={require("../../assets/icons/icon-sec.png")}
          style={{ width: 25, height: 25 }}
          resizeMode="contain"
        />
        <CustomText weight="bold" style={{ color: "#fff", letterSpacing: -1 }}>
          Grid {" "}
          <CustomText weight="light" style={{ color: "#fff" }}>
            beta
          </CustomText>
        </CustomText>
      </View>

      <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
        <Pressable
          style={{ position: "relative" }}
          onPress={() => router.push(notificationsRoute as any)}
        >
          <MaterialIcons name="notifications-none" color="white" size={30} />
          {count !== 0 && (
            <View
              style={{
                backgroundColor: "red",
                borderRadius: 12, // poluprečnik pola širine/visine
                width: 14,
                height: 14,
                alignItems: "center",
                justifyContent: "center",
                position: "absolute",
                top: 0,
                right: 1,
              }}
            >
              <CustomText
                style={{
                  color: "#fff",
                  fontWeight: "bold",
                  textAlign: "center",
                  fontSize: 10,
                }}
              >
                {count}
              </CustomText>
            </View>
          )}
        </Pressable>

        <Pressable onPress={() => router.push(menuRoute as any)}>
          <MaterialIcons name="menu" color="white" size={30} />
        </Pressable>
      </View>
    </View>
  );
};

export default Navigation;
