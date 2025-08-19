import AppSafeAreaView from "@/components/shared/AppSafeAreaView";
import BasicButton from "@/components/shared/BasicButton";
import CustomText from "@/components/shared/CustomText";
import GoBackMain from "@/components/shared/GoBackMain";
import ReservationAddPlayer from "@/components/shared/reservation/ReservationAddPlayer";
import ReservationPlayer from "@/components/shared/reservation/ReservationPlayer";
import ReservationPrice from "@/components/shared/reservation/ReservationPrice";
import ReservationTimeDate from "@/components/shared/reservation/ReservationTimeDate";
import ReservationType from "@/components/shared/reservation/ReservationType";
import { setReservation } from "@/store/reservationSlice";
import { RootState } from "@/store/store";
import { supabase } from "@/utils/supabase";
import { AntDesign } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { ActivityIndicator, Dimensions, ScrollView, View } from "react-native";
import { useDispatch, useSelector } from "react-redux";

const Reservation = () => {
  const reservation = useSelector((state: RootState) => state.reservation);
  const router = useRouter();
  const dispatch = useDispatch();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<
    null | "slot_taken" | "network" | "unknown"
  >(null);
  const [success, setSuccess] = useState<boolean>(false);

  const checkIfSlotsAreAvailable = async (slotIds: string[]) => {
    const { data, error } = await supabase
      .from("court_slots")
      .select("id, is_reserved")
      .in("id", slotIds);

    if (error) {
      // console.log("Greška prilikom provere slotova:", error);
      return false;
    }

    const anyTaken = data?.some((slot) => slot.is_reserved);
    return !anyTaken;
  };

  const addReservationToDb = async () => {
    const { data, error } = await supabase
      .from("reservations")
      .insert([
        {
          admin_id: reservation.clubId,
          court_id: reservation.courtId,
          player_id: reservation.player!.id,
          rival_id: reservation.rival?.id || null,
          date: reservation.date,
          type: reservation.reservationType,
          status: "progress",
        },
      ])
      .select()
      .single();

    if (error) {
      // console.log("Error pri ostavljanju reservations", error);
    }
    return data;
  };

  const updateCourtSlots = async () => {
    const { data, error } = await supabase
      .from("court_slots")
      .update({ is_reserved: true, reserved_by: reservation.player!.id })
      .in("id", reservation.slotIds);

    if (error) {
      // console.log("nije updatovao slotove"); 
    }

    return data;
  };

  const addReservationSlots = async (reservationId: string) => {
    // Pravi niz objekata za insert, svaki objekat povezuje reservation_id sa court_slot_id
    const records = reservation.slotIds.map((courtSlotId) => ({
      reservation_id: reservationId,
      court_slot_id: courtSlotId,
    }));

    const { data, error } = await supabase
      .from("reservation_slots")
      .insert(records);

    if (error) {
      // console.log("Greska prilikom reservation_slots"); 
    }

    return data;
  };

  const addReservationReceipt = async (
    reservationId: string,
    userId: string
  ) => {
    const { data, error } = await supabase
      .from("reservation_receipts")
      .insert([
        {
          reservation_id: reservationId,
          user_id: userId,
          read: false,
          type: "new_reservation",
        },
      ])
      .single();

    if (error) {
      // console.log("Greška prilikom kreiranja notifikacije:", error); 
    }

    return data;
  };

  const handleAddNewReservation = async () => {
    setLoading(true);

    try {
      // 0. Provera da li su slotovi dostupni
      const areSlotsFree = await checkIfSlotsAreAvailable(reservation.slotIds);

      if (!areSlotsFree) {
        setError("slot_taken");
        return;
      }

      // 1. Dodaj rezervaciju
      const reservationDb = await addReservationToDb();

      if (!reservationDb || !reservationDb.id) {
        // console.log("Rezervacija nije uspešno kreirana.");
      }

      // console.log(reservationDb.id);
      await updateCourtSlots();
      await addReservationSlots(reservationDb.id);
      await addReservationReceipt(reservationDb.id, reservation.player!.id); // igrač
      await addReservationReceipt(reservationDb.id, reservation.clubId!); // admin

      if (reservation.rival?.id) {
        await addReservationReceipt(reservationDb.id, reservation.rival.id); // rival ako postoji
      }

      // kada reservacija prodje ja moram da ga posaljem na screen koji ce da mu kaze da je rezervsano. Taj screen treba da bude samo success ili error.
      setSuccess(true);
      setLoading(false);
    } catch (error) {
      // console.log("Greška prilikom kreiranja rezervacije:", error);
      // ovde vrv da napravim nov screen, jer sad on mora da cuva state u reservationFeedback negde odakle bi ja znao sta i kako.
      setError("network");
      setLoading(false);
    }

    setLoading(false);
  };
  return (
    <AppSafeAreaView>
      {!error && !success && !loading && (
        <>
          <GoBackMain title={"Zakažite termin"} />
          <ScrollView
            showsVerticalScrollIndicator={false}
            style={{ paddingHorizontal: 20 }}
          >
            {reservation.player === null ? (
              <ReservationAddPlayer
                onPress={() => router.push("/(club)/(_reservation)/search")}
                border={false}
                title="Dodajte igrača"
                subtitle="Igrač na koga ce biti ostavljena rezervacija"
              />
            ) : (
              <ReservationPlayer
                title="Izabrani igrač"
                showIcon={true}
                name={reservation.player!.name}
                image={reservation.player!.image}
                score={reservation.player!.score}
                border={false}
                onPress={() => dispatch(setReservation({ player: null }))}
                icon={<AntDesign name="close" size={24} color="black" />}
              />
            )}
            <ReservationTimeDate />
            <ReservationPrice />
            <ReservationType />
            {/* u koliko setova se igra, gemova i to */}
            {/* <ReservationType /> */}

            {reservation.rival === null ? (
              <ReservationAddPlayer
                onPress={() => router.push("/(club)/(_reservation)/search")}
                border={false}
                title="Dodajte rivala"
                subtitle="Ukoliko niste sigurno moći ćete i naknadno"
              />
            ) : (
              <ReservationPlayer
                title="Izabrani protivnik"
                showIcon={true}
                name={reservation.rival!.name}
                image={reservation.rival!.image}
                score={reservation.rival!.score}
                border={false}
                onPress={() => dispatch(setReservation({ rival: null }))}
                icon={<AntDesign name="close" size={24} color="black" />}
              />
            )}

            {/* Ukoliko je sve selektovano prikazuje se btn */}
            {reservation.reservationType && reservation.player && (
              <BasicButton
                title="Rezervisite"
                color={"#2F52D5"}
                //   onPress={() => router.replace("/reservationConfirmation")}
                onPress={() => handleAddNewReservation()}
              />
            )}
          </ScrollView>
        </>
      )}

      {/* message je reusable komponenta */}
      {/* ali vraticu se na to kada odredim kako ce da izgleda i sta ce da sadrzi */}
      {error && !success && !loading && (
        <View
          style={{
            paddingHorizontal: 20,
            justifyContent: "space-around",
            flex: 1,
          }}
        >
          <View>
            {error === "slot_taken" && (
              <>
                <CustomText
                  weight="bold"
                  style={{
                    fontSize: 26,
                    letterSpacing: -1,
                    textAlign: "center",
                    color: "#FF5454",
                  }}
                >
                  Termin nije rezervisan.
                </CustomText>

                <CustomText style={{ textAlign: "center" }}>
                  Nažalost, termin je u međuvremenu rezervisan.
                </CustomText>
              </>
            )}
            {error === "network" && (
              <>
                <CustomText
                  weight="bold"
                  style={{
                    fontSize: 26,
                    letterSpacing: -1,
                    textAlign: "center",
                    color: "#FF5454",
                  }}
                >
                  Termin nije rezervisan.
                </CustomText>
                <CustomText>Greška sa konekcijom. Pokušaj ponovo.</CustomText>
              </>
            )}
          </View>
          <BasicButton
            color="#2F52D5"
            title="Zatvorite"
            onPress={() => router.replace("/(club)/tabs")}
          />
        </View>
      )}

      {/* message je reusable komponenta */}
      {!error && success && !loading && (
        <View
          style={{
            paddingHorizontal: 20,
            justifyContent: "space-around",
            flex: 1,
          }}
        >
          <View>
            <CustomText
              weight="bold"
              style={{
                fontSize: 26,
                letterSpacing: -1,
                textAlign: "center",
                color: "#19B731",
              }}
            >
              Termin rezervisan.
            </CustomText>
            <CustomText style={{ textAlign: "center" }}>
              Uspešno ste rezervisali termin.
            </CustomText>
          </View>
          <BasicButton
            color="#2F52D5"
            title="Zatvorite"
            onPress={() => router.replace("/(club)/tabs")}
          />
        </View>
      )}

      {loading && (
        <View
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: Dimensions.get("window").width,
            height: Dimensions.get("window").height,

            justifyContent: "center",
            alignItems: "center",
            zIndex: 9999,
          }}
        >
          <ActivityIndicator size="large" color="#C3D82E" />
        </View>
      )}
    </AppSafeAreaView>
  );
};

export default Reservation;
