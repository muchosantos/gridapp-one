import { RootState } from "@/store/store";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import { format, parseISO } from "date-fns";
import { View } from "react-native";
import { useSelector } from "react-redux";
import CustomText from "../CustomText";
import ReservationTitle from "./ReservationTitle";

const ReservationTimeDate = () => {
  const reservation = useSelector((state: RootState) => state.reservation);
  return (
    <View
      style={{
        borderBottomColor: "#cecece",
        borderBottomWidth: 1,
        paddingVertical: 20,
      }}
    >
      <ReservationTitle title="Rezervacija" />
      <View
        style={{
          marginTop: 20,
          marginVertical: 10,
          flexDirection: "row",
          gap: 10,
          alignItems: "center",
        }}
      >
        <Ionicons name="calendar" size={24} color="black" />
        <CustomText>
          {reservation.reservationTimeRange},{" "}
          {format(parseISO(reservation.date!), "dd.MM.yyyy")}
        </CustomText>
      </View>

      <View
        style={{
          flexDirection: "row",
          gap: 10,
          alignItems: "center",
        }}
      >
        <MaterialIcons name="location-on" size={24} color="black" />
        <CustomText>
          {reservation.clubName}, {reservation.courtName}
        </CustomText>
      </View>
    </View>
  );
};

export default ReservationTimeDate;
