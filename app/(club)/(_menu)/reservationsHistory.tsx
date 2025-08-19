import AppSafeAreaView from "@/components/shared/AppSafeAreaView";
import GoBackSecondary from "@/components/shared/GoBackSecondary";
import NoReservations from "@/components/shared/match/NoReservations";
import NotificationNewForAdmin from "@/components/shared/notifications/NotifcationNewForAdmin";
import { fetchAllReservationsForClub } from "@/helpers/reusable";
import { RootState } from "@/store/store";
import { ReservationNotification } from "@/types";
import { useQuery } from "@tanstack/react-query";
import React from "react";
import {
  ActivityIndicator,
  Dimensions,
  FlatList,
  Pressable,
  View,
} from "react-native";
import { useSelector } from "react-redux";

const ReservationsHistory = () => {
  const admin = useSelector((state: RootState) => state.admin);
  const adminId = admin.id;

  const {
    data: notifications = [],
    isLoading,
    error,
  } = useQuery({
    queryKey: ["fetchAllReservationsForClub", adminId],
    queryFn: () => fetchAllReservationsForClub(adminId!),
    enabled: !!adminId,
  });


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
      <NotificationHistoryBox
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

  return (
    <AppSafeAreaView>
      {isLoading && (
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

      {!isLoading && !error && (
        <>
          <GoBackSecondary
            title="Istorija rezervacija"
            resetState={false}
            showSave={false}
            padding
          />
          <View>
            {notifications.length === 0 ? (
              <NoReservations />
            ) : (
              <FlatList
                data={notifications}
                keyExtractor={(item) => item.id.toString()}
                renderItem={renderNotificationItem}
                contentContainerStyle={{ paddingBottom: 40 }} // umesto da uvijaš u ScrollView
              />
            )}
          </View>
        </>
      )}
    </AppSafeAreaView>
  );
};

export default ReservationsHistory;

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

const NotificationHistoryBox = ({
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
  return (
    <Pressable>
      <NotificationNewForAdmin
        timeRange={timeRange}
        date={date}
        playerImage={playerImage}
        playerName={playerName}
        isRead={isRead}
        courtName={courtName}
        createdAt={createdAt}
      />
    </Pressable>
  );
};
