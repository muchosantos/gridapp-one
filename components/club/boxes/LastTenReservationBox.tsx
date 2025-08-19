import CustomText from "@/components/shared/CustomText";
import { formatSimpleDate } from "@/helpers/reusable";
import { setMatch } from "@/store/matchSlice";
import { AntDesign } from "@expo/vector-icons";
import { Pressable, View } from "react-native";
import { useDispatch } from "react-redux";
import LastTenBoxReservationPlayer from "./LastTenBoxReservationPlayer";

interface LastTenReservationBoxProps {
  item:any;
  handleNext:() => void
}

const LastTenReservationBox = ({ item, handleNext }: LastTenReservationBoxProps) => {
  const dispatch = useDispatch();
  const handlePressBox = () => {
    dispatch(setMatch({ reservation_id: item.id }));
    handleNext()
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
        width: 270,
        backgroundColor: "#fff",
        borderRadius: 10,
        marginTop: 20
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
        <LastTenBoxReservationPlayer
          border={true}
          playerName={item.player.full_name}
          playerImage={item.player.profile_image}
          playerId={item.player.id!}
          playerScore={item.player.score}
        />
        {!item.rival?.id && (
          <View
            style={{
              paddingHorizontal: 10,
              flexDirection: "row",
              alignItems: "center",
              gap: 10,
              paddingVertical: 20,
            }}
          >
            <AntDesign name="pluscircleo" size={50} color="#3053D7" />
            <CustomText weight="bold">Dodajte protivnika</CustomText>
          </View>
        )}
        {item.rival?.id && (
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


export default LastTenReservationBox