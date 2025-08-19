import { RootState } from "@/store/store";
import { supabase } from "@/utils/supabase";
import { useRouter } from "expo-router";
import { View } from "react-native";
import { useSelector } from "react-redux";
import BasicButton from "../BasicButton";
import CustomText from "../CustomText";
import MatchDisclaimer from "./MatchDisclaimer";

const MatchCancelReservation = () => {
  const match = useSelector((state: RootState) => state.match);
  const router = useRouter();

  // 1. Korak
  const changeReservationStatus = async (reservationId: string) => {
    const { data, error } = await supabase
      .from("reservations")
      .update({ status: "canceled" })
      .eq("id", reservationId);

    if (error) {
      console.log("Greška pri update reservations:", error);
      return null;
    }
  };

  // 2. Korak
  const findReservationSlotsFromId = async (reservationId: string) => {
    const { data, error } = await supabase
      .from("reservation_slots")
      .select("court_slot_id")
      .eq("reservation_id", reservationId);

    if (error) {
      console.log("Greska prilikom uzimanja slots_ids:", error);
    }

    return data;
  };

  // 3. Korak
  const changeReservedSlots = async (slotIds: string[]) => {
    const { error } = await supabase
      .from("court_slots")
      .update({ is_reserved: false, reserved_by: null })
      .in("id", slotIds);

    if (error) {
      console.error("Greška pri oslobađanju slotova:", error);
    }
  };

  // 4. Korak slanje notifikacije
  // ovo je mozda i reusable

  const sendNotification = async (reservationId: string, userId: string) => {
    const { error: receiptError } = await supabase
      .from("reservation_receipts")
      .insert({
        reservation_id: reservationId,
        user_id: userId,
        read: false,
        type: "canceled_reservation",
      });

    if (receiptError) {
      console.log("Greška prilikom kreiranja notifikacije:", receiptError);
      return;
    }
  };

  const handleCancelReservation = async () => {
    const reservationId = match.reservation_id;

    try {
      if (!reservationId) {
        console.log("Nema reservation_receipt");
        return;
      }

      await changeReservationStatus(reservationId);

      const slotObjects = await findReservationSlotsFromId(reservationId);

      if (!slotObjects || slotObjects.length === 0) {
        console.log("Nema slotova");
        return;
      }

      const slotIds = slotObjects.map((slot) => slot.court_slot_id);

      await changeReservedSlots(slotIds);

      await sendNotification(reservationId, match.clubId!);
      await sendNotification(reservationId, match.player!.id!);

      if (match.rival?.id) {
        await sendNotification(reservationId, match.rival.id);
      }

      router.push("/(club)/tabs");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <View>
      <CustomText
        weight="bold"
        style={{ marginVertical: 20, fontSize: 24, letterSpacing: -0.5 }}
      >
        Prekidate rezervaciju?
      </CustomText>
      <MatchDisclaimer />
      <BasicButton
        onPress={() => handleCancelReservation()}
        title="Poništite rezervaciju"
        color="#000"
      />
    </View>
  );
};

export default MatchCancelReservation;
