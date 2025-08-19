import { RootState } from "@/store/store";
import { MaterialIcons } from "@expo/vector-icons";
import { differenceInMinutes, parse } from "date-fns";
import { View } from "react-native";
import { useSelector } from "react-redux";
import CustomText from "../CustomText";
import ReservationTitle from "./ReservationTitle";

const ReservationPrice = () => {
  const reservation = useSelector((state: RootState) => state.reservation);

  const durationInMinutes = (() => {
    if (!reservation.reservationTimeRange) return null;

    const [start, end] = reservation.reservationTimeRange.split(" - ");
    const startDate = parse(start, "HH:mm", new Date());
    const endDate = parse(end, "HH:mm", new Date());

    return differenceInMinutes(endDate, startDate);
  })();

  const getDurationInMinutes = (range: string) => {
    const [start, end] = range.split(" - ");

    const [startHour, startMin] = start.split(":").map(Number);
    const [endHour, endMin] = end.split(":").map(Number);

    const startTotal = startHour * 60 + startMin;
    const endTotal = endHour * 60 + endMin;

    return endTotal - startTotal;
  };

  const getTotalPrice = (range: string, pricePerHour = 250) => {
    const minutes = getDurationInMinutes(range);
    const hours = minutes / 60;
    return hours * pricePerHour;
  };

  return (
    <View
      style={{
        borderBottomColor: "#cecece",
        borderBottomWidth: 1,
        paddingVertical: 20,
      }}
    >
      <ReservationTitle title="Vreme i cena" />

      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
          marginTop: 10,
          marginBottom: 10,
        }}
      >
        <View style={{ flexDirection: "row", gap: 10, alignItems: "center" }}>
          <MaterialIcons name="access-time-filled" size={60} color="black" />
          <CustomText
            weight="bold"
            style={{ fontSize: 18, letterSpacing: -0.8 }}
          >
            {durationInMinutes} min
          </CustomText>
        </View>

        <View>
          <CustomText
            weight="bold"
            style={{ fontSize: 18, letterSpacing: -0.8 }}
          >
            {getTotalPrice(reservation.reservationTimeRange!, 250)} RSD
          </CustomText>
        </View>
      </View>

      <CustomText style={{ fontSize: 12 }} weight="light">
        Plaćanje se vrši na licu mesta.
      </CustomText>
    </View>
  );
};

export default ReservationPrice;
