import AppSafeAreaView from "@/components/shared/AppSafeAreaView";
import BasicButton from "@/components/shared/BasicButton";
import CollapsibleHeader, {
  MAX_HEIGHT,
} from "@/components/shared/match/CollapsibleHeader";
import MatchAddResultSheet from "@/components/shared/match/MatchAddResultSheet";
import MatchCancelReservation from "@/components/shared/match/MatchCancelReservation";

import MatchHeadToHead from "@/components/shared/match/MatchHeadToHead";
import MatchHistory from "@/components/shared/match/MatchHistory";
import MatchPlayersInformations from "@/components/shared/match/MatchPlayersInformations";
import {
  calculateWinPercentage,
  fetchSelectedReservationForMatch,
  formatSimpleDate,
} from "@/helpers/reusable";
import { setMatch } from "@/store/matchSlice";
import { RootState } from "@/store/store";
import { supabase } from "@/utils/supabase";
import { useUser } from "@clerk/clerk-expo";
import BottomSheet, {
  BottomSheetBackdrop,
  BottomSheetView,
} from "@gorhom/bottom-sheet";
import { useQuery } from "@tanstack/react-query";
import { useRouter } from "expo-router";
import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  ActivityIndicator,
  Dimensions,
  Keyboard,
  KeyboardAvoidingView,
  View,
} from "react-native";
import Animated, {
  useAnimatedScrollHandler,
  useSharedValue,
} from "react-native-reanimated";
import { useDispatch, useSelector } from "react-redux";

const Match = () => {
  // e sad ovde kada se udje u match on mora da ima prvo loading state
  // jer vrsim fetch za pocetak i to odmah cim se udje ovde
  const match = useSelector((state: RootState) => state.match);
  const dispatch = useDispatch();

  const reservation_id = match.reservation_id;

  const {
    data: reservation,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["selectedReservation", reservation_id],
    queryFn: () => fetchSelectedReservationForMatch(reservation_id!),
    enabled: !!reservation_id, // query se poziva samo ako playerId postoji
  });

  // console.log("Greska prilikom useQuery - ", error);

  useEffect(() => {
    if (reservation) {
      const slots = reservation?.reservation_slots?.map((rs) => rs.slot) || [];
      const firstSlot = slots[0];
      const lastSlot = slots[slots.length - 1];
      const timeRange =
        firstSlot && lastSlot
          ? `${firstSlot.start_time} - ${lastSlot.end_time}`
          : "Nepoznato vreme";

      const matchObj = {
        player: {
          id: reservation.player.id,
          full_name: reservation.player.full_name,
          image: reservation.player.profile_image,
          score: reservation.player.score,
          hand: reservation.player.preferred_hand,
          surface: reservation.player.favorite_surface,
          location: reservation.player.location,
          height: reservation.player.height,
          fitness: reservation.player.fitness_level,
          winRate: calculateWinPercentage(
            reservation.player.matches_played,
            reservation.player.matches_won
          ),
        },
        rival: {
          id: reservation.rival?.id,
          full_name: reservation.rival?.full_name,
          image: reservation.rival?.profile_image,
          score: reservation.rival?.score,
          hand: reservation.rival?.preferred_hand,
          surface: reservation.rival?.favorite_surface,
          location: reservation.rival?.location,
          height: reservation.rival?.height,
          fitness: reservation.rival?.fitness_level,
          winRate: calculateWinPercentage(
            reservation.rival?.matches_played,
            reservation.rival?.matches_won
          ),
        },
        reservation_id: reservation_id,
        date: formatSimpleDate(reservation.date),
        time: timeRange,
        matchType: reservation.type,
        courtName: reservation.court.name,
        clubName: reservation.club.name,
        clubId: reservation.club.id,
        surface: reservation.court.surface,
        indoor: reservation.court.indoor,
        reservationStatus: reservation.status,
        result: reservation.result,
      };

      dispatch(setMatch(matchObj));
    }
  }, [reservation, dispatch, reservation_id]);

  const scrollY = useSharedValue(0);
  const bottomSheet = useRef<BottomSheet>(null);
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [sheetType, setSheetType] = useState<"cancel" | "result" | null>(null);

  const snapPoints = useMemo(() => ["90%"], []);

  const scrollHandler = useAnimatedScrollHandler((event) => {
    scrollY.value = event.contentOffset.y;
  });

  const renderBackdrop = useCallback(
    (props: any) => (
      <BottomSheetBackdrop
        {...props}
        disappearsOnIndex={-1}
        appearsOnIndex={0}
        opacity={0.7}
        pressBehavior="close"
      />
    ),
    []
  );

  const { user } = useUser();

  // const enableButton = match.player?.id === user?.id;
  const router = useRouter();

  const updateResevationResult = async (reservationId: string) => {
    const { error } = await supabase
      .from("reservations")
      .update({
        result: null,
        winner: null,
        status: "finished",
      })
      .eq("id", reservationId);

    if (error) {
      // console.log("Greška prilikom upisa rezultata:", error);
    }
  };

  const findReservationSlotsFromId = async (reservationId: string) => {
    const { data, error } = await supabase
      .from("reservation_slots")
      .select("court_slot_id")
      .eq("reservation_id", reservationId);

    if (error) {
      // console.log("Greska prilikom uzimanja slots_ids:", error);
    }

    return data;
  };

  const changeReservedSlots = async (slotIds: string[]) => {
    const { error } = await supabase
      .from("court_slots")
      .update({ is_reserved: false, reserved_by: null })
      .in("id", slotIds);

    if (error) {
      console.error("Greška pri oslobađanju slotova:", error);
    }
  };

  // 4. poslati notifkacije svim ucesnicima i adminu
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
          type: "finished_reservation",
        },
      ])
      .single();

    if (error) {
      // console.log("Greška prilikom kreiranja notifikacije:", error);
    }

    return data;
  };

  const handleFinishTraining = async () => {
    const reservationId = match.reservation_id;
    const clubId = match.clubId;
    const rivalId = match.rival?.id;
    const playerId = match.player?.id;

    try {
      await updateResevationResult(reservationId!);
      const slotObjects = await findReservationSlotsFromId(reservationId!);

      if (!slotObjects || slotObjects.length === 0) {
        // console.log("Nema slotova");
        return;
      }

      const slotIds = slotObjects.map((slot) => slot.court_slot_id);

      await changeReservedSlots(slotIds);
      await addReservationReceipt(reservationId!, clubId!);
      await addReservationReceipt(reservationId!, rivalId!);
      await addReservationReceipt(reservationId!, playerId!);

      router.push("/(player)/tabs");
    } catch (error) {
      // console.log(error);
    }
  };

  return (
    <>
      {isLoading && (
        <View
          style={{
            position: "absolute",
            backgroundColor: "#05003F",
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

      {!isLoading && (
        <>
          <AppSafeAreaView>
            <CollapsibleHeader
              onAddRival={() => router.push("/(player)/(_match)/search")}
              scrollY={scrollY}
              onCancel={() => {
                setIsOpen(true);
                setSheetType("cancel");
                bottomSheet.current?.expand();
              }}
            />
            <Animated.ScrollView
              onScroll={scrollHandler}
              scrollEventThrottle={16}
              contentContainerStyle={{
                paddingTop: MAX_HEIGHT + 30,
                paddingBottom: 30,
              }}
              style={{ flex: 1, paddingHorizontal: 20 }}
              showsVerticalScrollIndicator={false}
            >
              {/*samo da popinim posle menjam */}
              {/* ako rival ne postoji ne prikazujem ovo */}
              {/* tada prikazujem samo neke osnovne stvari koje korisnik ima koji je rezervisao,  */}
              {/* jbt ovo me bas jebe. */}
              {match.rival?.id && match.reservationStatus !== "canceled" && (
                <>
                  <MatchHeadToHead />
                  <MatchHistory />
                </>
              )}
              <MatchPlayersInformations />
              {!(
                match.reservationStatus === "finished" ||
                match.reservationStatus === "canceled"
              ) && (
                <>
                  {(match.matchType === "Sparing meč" ||
                    match.matchType === "Turnir - Liga Svilajnac") &&
                    match.rival?.id && (
                      <BasicButton
                        title="Unesite rezultat i završite meč"
                        onPress={() => {
                          setIsOpen(true);
                          setSheetType("result");
                          bottomSheet.current?.expand();
                        }}
                        color="#3053D7"
                      />
                    )}

                  {match.matchType === "Trening" && (
                    <BasicButton
                      title="Završite trening"
                      onPress={() => handleFinishTraining()}
                      color="#3053D7"
                    />
                  )}
                </>
              )}
            </Animated.ScrollView>
          </AppSafeAreaView>

          <BottomSheet
            snapPoints={snapPoints}
            ref={bottomSheet}
            index={-1}
            enablePanDownToClose={true}
            onClose={() => {
              Keyboard.dismiss();
              setIsOpen(false);
              bottomSheet.current?.close();
            }}
            backdropComponent={renderBackdrop}
          >
            <BottomSheetView
              style={{ paddingHorizontal: 20, paddingVertical: 20 }}
            >
              <KeyboardAvoidingView behavior="padding">
                {sheetType === "cancel" && <MatchCancelReservation />}
                {sheetType === "result" && <MatchAddResultSheet />}
              </KeyboardAvoidingView>
            </BottomSheetView>
          </BottomSheet>
        </>
      )}
    </>
  );
};

export default Match;
