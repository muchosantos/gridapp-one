import AppSafeAreaView from "@/components/shared/AppSafeAreaView";
import GoBackMain from "@/components/shared/GoBackMain";
import NoNotifications from "@/components/shared/notifications/NoNotifications";
import NotificationCanceledBox from "@/components/shared/notifications/NotificationCanceledBox";
import NotificationFinishedBox from "@/components/shared/notifications/NotificationFinished";
import NotificationPlayerBox from "@/components/shared/notifications/NotificationPlayerBox";
import NotificationRivalBox from "@/components/shared/notifications/NotificationRivalBox";
import NotificationsDateRangeLabel from "@/components/shared/notifications/NotificationsDateRangeLabel";
import {
  fetchPlayerNotifications,
  groupNotificationsByDate,
} from "@/helpers/reusable";
import { setMatch } from "@/store/matchSlice";
import { RootState } from "@/store/store";
import { ReservationNotification } from "@/types";
import { supabase } from "@/utils/supabase";
import { useQuery } from "@tanstack/react-query";
import { useRouter } from "expo-router";
import React from "react";
import {
  ActivityIndicator,
  Dimensions,
  Pressable,
  SectionList,
  View,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";

const Notifications = () => {
  const player = useSelector((state: RootState) => state.player);
  const playerId = player.id;

  const {
    data: notifications,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["playerNotfifications", playerId],
    queryFn: () => fetchPlayerNotifications(playerId!),
    enabled: !!playerId,
  });

  // console.log("Error iz notifikacija - ", error); 

  const renderNotificationItem = ({
    item,
  }: {
    item: ReservationNotification;
  }) => {
    // receipt
    const type = item.type;
    const isRead = item.read;
    const createdAt = item.created_at;
    const receipt_id = item.id;
    const reservation = item.reservation;
    // reservation
    const reservation_id = reservation.id;
    const clubName = reservation?.club?.name || "Nepoznat klub";
    const courtName = reservation?.court?.name || "Nepoznat teren";
    const clubImage = reservation?.club?.profile_image || "";

    const slots = reservation?.reservation_slots?.map((rs) => rs.slot) || [];
    const firstSlot = slots[0];
    const lastSlot = slots[slots.length - 1];
    const timeRange =
      firstSlot && lastSlot
        ? `${firstSlot.start_time} - ${lastSlot.end_time}`
        : "Nepoznato vreme";
    const reservationDate = reservation.date;

    const playerImage = reservation.player.profile_image;
    const playerName = reservation.player.full_name;
    const playerIdFromReservation = reservation.player.id;
    const rivalId = item.reservation.rival?.id ?? null;
    const rivalImage = item.reservation.rival?.profile_image ?? null;

    return (
      <NotificationBox
        clubImage={clubImage}
        clubName={clubName}
        courtName={courtName}
        createdAt={createdAt}
        timeRange={timeRange}
        playerIdFromReservation={playerIdFromReservation!}
        playerImage={playerImage}
        playerName={playerName}
        receipt_id={receipt_id}
        rivalId={rivalId}
        rivalImage={rivalImage}
        isRead={isRead}
        date={reservationDate}
        type={type}
        reservation_id={reservation_id}
      />
    );
  };

  const grouped = groupNotificationsByDate(notifications ?? []);

  const sections = [
    { title: "Danas", data: grouped.today },
    { title: "Proteklih 7 dana", data: grouped.last7Days },
    { title: "Protekli 30 dana", data: grouped.last30Days },
    { title: "Starije", data: grouped.older },
  ].filter((section) => section.data.length > 0);

  return (
    <AppSafeAreaView>
      <GoBackMain title={"Notifikacije"} />

      {isLoading ? (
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
      ) : notifications && notifications.length > 0 ? (
        <SectionList
          sections={sections}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => renderNotificationItem({ item })}
          renderSectionHeader={({ section: { title } }) => (
            <NotificationsDateRangeLabel title={title} />
          )}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 30 }}
        />
      ) : (
        <NoNotifications />
      )}
    </AppSafeAreaView>
  );
};

export default Notifications;

interface NotificationBoxProps {
  clubImage: string;
  createdAt: string;
  clubName: string;
  courtName: string;
  isRead: boolean;
  timeRange: string;
  date: string;
  playerIdFromReservation: string;
  playerImage: string;
  playerName: string;
  rivalId: string | null;
  rivalImage: string | null;
  type: string;
  receipt_id: string;
  reservation_id: string;
}

const NotificationBox = ({
  clubImage,
  createdAt,
  clubName,
  courtName,
  isRead,
  timeRange,
  date,
  playerIdFromReservation,
  playerImage,
  playerName,
  rivalId,
  rivalImage,
  receipt_id,
  type,
  reservation_id,
}: NotificationBoxProps) => {
  const player = useSelector((state: RootState) => state.player);
  const currentPlayerId = player.id;
  const router = useRouter();
  const dispatch = useDispatch();

  const reservationPlayer = player.id === playerIdFromReservation;
  const rivalPlayer = player.id === rivalId;

  const handlePressNotification = async () => {
    if (!isRead) {
      try {
        await supabase
          .from("reservation_receipts")
          .update({ read: true })
          .eq("id", receipt_id)
          .eq("user_id", currentPlayerId);
        router.push("/(player)/(_match)/match");
        dispatch(setMatch({ reservation_id: reservation_id }));
      } catch (error) {
        // console.log(error);
      }
    } else {
      // console.log("samo screen");
      router.push("/(player)/(_match)/match");
      dispatch(setMatch({ reservation_id: reservation_id }));
    }
  };

  return (
    <Pressable onPress={() => handlePressNotification()}>
      {type === "new_reservation" && (
        <>
          {reservationPlayer && (
            <NotificationPlayerBox
              timeRange={timeRange}
              date={date}
              clubImage={clubImage}
              clubName={clubName}
              isRead={isRead}
              courtName={courtName}
              createdAt={createdAt}
            />
          )}

          {rivalPlayer && (
            <NotificationRivalBox
              timeRange={timeRange}
              createdAt={createdAt}
              clubName={clubName}
              courtName={courtName}
              playerImage={playerImage}
              playerName={playerName}
              isRead={isRead}
              date={date}
            />
          )}
        </>
      )}

      {type === "canceled_reservation" && (
        <NotificationCanceledBox
          timeRange={timeRange}
          date={date}
          createdAt={createdAt}
          clubImage={clubImage}
          clubName={clubName}
          courtName={courtName}
          isRead={isRead}
        />
      )}

      {/* ovde pre svega moras da napravis i za rivala i za igraca kao gore */}
      {/* za sad napravi jednu za sve. */}
      {type === "finished_reservation" && (
        <NotificationFinishedBox
          timeRange={timeRange}
          playerImage={playerImage}
          rivalImage={rivalImage}
          date={date}
          createdAt={createdAt}
          clubImage={clubImage}
          clubName={clubName}
          courtName={courtName}
          isRead={isRead}
        />
      )}
    </Pressable>
  );
};
