import CustomText from "@/components/shared/CustomText";
import HomeMainTitle from "@/components/shared/HomeMainTitle";
import {
  fetchLastTenTrainingsForClub,
  formatSimpleDate,
} from "@/helpers/reusable";
import { setMatch } from "@/store/matchSlice";
import { RootState } from "@/store/store";
import { useUser } from "@clerk/clerk-expo";
import { useQuery } from "@tanstack/react-query";
import { useRouter } from "expo-router";
import { FlatList, Pressable, View } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import LastTenBoxReservationPlayer from "./LastTenBoxReservationPlayer";

interface LastTenTrainingsForClubProps {
  adminId: string;
}
const LastTenTraininsForClub = ({ adminId }: LastTenTrainingsForClubProps) => {
  const {
    data: trainings,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["lastTenTrainingsForClub", adminId],
    queryFn: () => fetchLastTenTrainingsForClub(adminId!),
    enabled: !!adminId,
  });

  console.log(trainings);

  return (
    <View style={{ marginVertical: 30 }}>
      {trainings?.length !== 0 && (
        <HomeMainTitle
          title="Završeni treninzi"
          subtitle="Poslednjih 10 završenih treninga"
        />
      )}
      <FlatList
        data={trainings}
        keyExtractor={(item) => item.id.toString()} // koristimo id umesto item.toString()
        renderItem={({ item }) => <LastTenTrainingsBox item={item} />}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ gap: 20, paddingHorizontal: 20 }}
      />
    </View>
  );
};

export default LastTenTraininsForClub;

interface LastTenTrainingsBoxProps {
  item: any;
  width?: boolean;
}
const LastTenTrainingsBox = ({ item, width }: LastTenTrainingsBoxProps) => {
  const { user } = useUser();
  const router = useRouter();

  const playerId = useSelector((state: RootState) => state.player).id;
  const adminId = useSelector((state: RootState) => state.admin).id;

  const isPlayer = user?.id === playerId;
  const isAdmin = user?.id === adminId;

  const dispatch = useDispatch();
  const handlePressBox = () => {
    dispatch(setMatch({ reservation_id: item.id }));
    if (isPlayer) {
      router.push("/(player)/(_match)/match");
    }

    if (isAdmin) {
      router.push("/(club)/(_match)/match");
    }
    // stavi u redux, match redux i preusmeri na match
  };

  const slots = item?.reservation_slots?.map((rs: any) => rs.slot) || [];
  const firstSlot = slots[0];
  const lastSlot = slots[slots.length - 1];
  const timeRange =
    firstSlot && lastSlot
      ? `${firstSlot.start_time} - ${lastSlot.end_time}`
      : "Nepoznato vreme";

  return (
    <Pressable
      style={{
        width: width ? "100%" : 270,
        backgroundColor: "#fff",
        borderRadius: 10,
        marginTop: 20,
      }}
      onPress={() => handlePressBox()}
    >
      {/* top */}
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
          padding: 10,
          borderBottomColor: "#cecece",
          borderBottomWidth: 0.5,
        }}
      >
        <CustomText style={{ fontSize: 10 }}>
          {formatSimpleDate(item.date)} {timeRange}, {item.court.name}
        </CustomText>
        {/* ovo je dodatna informacija koju trenutno nemam, to treba da se sredi uz novu tabelu za turnir */}
        <CustomText style={{ fontSize: 10 }}>{item.type}</CustomText>
      </View>

      {/* bottom */}
      <View>
        <LastTenBoxReservationPlayer
          border={true}
          playerName={item.player.full_name}
          playerImage={item.player.profile_image}
          playerId={item.player.id!}
          playerScore={item.player.score}
        />

        {item.rival !== null && (
          <LastTenBoxReservationPlayer
            border={false}
            playerName={item.rival.full_name}
            playerImage={item.rival.profile_image}
            playerId={item.rival.id!}
            playerScore={item.rival.score}
          />
        )}
      </View>
    </Pressable>
  );
};
