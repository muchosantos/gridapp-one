import CustomText from "@/components/shared/CustomText";
import { formatSimpleDate } from "@/helpers/reusable";
import { setMatch } from "@/store/matchSlice";
import { RootState } from "@/store/store";
import { useUser } from "@clerk/clerk-expo";
import { useRouter } from "expo-router";
import { Pressable, View } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import LastTenBoxMatchPlayer from "./LastTenMatchBoxPlayer";

interface LastTenMatchesBoxProps {
  item: any;
  width?: boolean;
}

const LastTenMatchBox = ({ item , width}: LastTenMatchesBoxProps) => {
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

  const playerWinner = item.winner === item.player.id;
  const rivalWinner = item.winner === item.rival.id;

  const playerResult = item.result?.[item.player.id] ?? null;
  const rivalResult = item.rival?.id
    ? item.result?.[item.rival.id] ?? null
    : null;

  return (
    <Pressable
      style={{
        width: width ? '100%' : 270,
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
          {formatSimpleDate(item.date)} {timeRange}
        </CustomText>
        {/* ovo je dodatna informacija koju trenutno nemam, to treba da se sredi uz novu tabelu za turnir */}
        <CustomText style={{ fontSize: 10 }}>{item.type}</CustomText>
      </View>

      {/* bottom */}
      <View>
        <LastTenBoxMatchPlayer
          result={playerResult}
          winner={playerWinner}
          border={true}
          playerName={item.player.full_name}
          playerImage={item.player.profile_image}
          playerId={item.player.id!}
          playerScore={item.player.score}
        />

        <LastTenBoxMatchPlayer
          result={rivalResult}
          border={false}
          winner={rivalWinner}
          playerName={item.rival.full_name}
          playerImage={item.rival.profile_image}
          playerId={item.rival.id!}
          playerScore={item.rival.score}
        />
      </View>
    </Pressable>
  );
};

export default LastTenMatchBox;
