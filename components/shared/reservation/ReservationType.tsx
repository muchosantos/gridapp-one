import { setReservation } from "@/store/reservationSlice";
import { useState } from "react";
import { View } from "react-native";
import { useDispatch } from "react-redux";
import ReservationText from "./ReservationText";
import ReservationTitle from "./ReservationTitle";
import ReservationTypeButton from "./ReservationTypeButton";

const ReservationType = () => {
  const [reservationType, setReservationType] = useState<string | null>(null);
  const dispatch = useDispatch();

  const handleSelect = (type: string) => {
    setReservationType(type);
    dispatch(setReservation({ reservationType: type }));
  };

  return (
    <View
      style={{
        borderBottomColor: "#cecece",
        borderBottomWidth: 1,
        paddingVertical: 20,
      }}
    >
      <ReservationTitle title="Tip Rezervacije" />

      <ReservationText title="Izaberite vrstu rezervacije" />

      <View style={{ flexDirection: "row", gap: 10, marginTop: 20 }}>
        {["Turnir - Liga Svilajnac", "Sparing meč", "Trening"].map((type) => (
          <ReservationTypeButton
            key={type}
            title={type}
            selected={reservationType === type}
            onPress={() => handleSelect(type)}
          />
        ))}
      </View>
    </View>
  );
};

export default ReservationType;
