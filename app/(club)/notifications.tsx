import AppSafeAreaView from "@/components/shared/AppSafeAreaView";
import GoBackMain from "@/components/shared/GoBackMain";
import NoNotifications from "@/components/shared/notifications/NoNotifications";
import NotificationsDateRangeLabel from "@/components/shared/notifications/NotificationsDateRangeLabel";
import {
  fetchPlayerNotifications,
  groupNotificationsByDate,
} from "@/helpers/reusable";
import { RootState } from "@/store/store";
import { ReservationNotification } from "@/types";
import { useQuery } from "@tanstack/react-query";
import { ActivityIndicator, Dimensions, SectionList, View } from "react-native";
import { useSelector } from "react-redux";

import NotificationBox from "@/components/shared/notifications/NotificationBox";
import React from "react";

const Notifications = () => {
  const admin = useSelector((state: RootState) => state.admin);
  const adminId = admin.id;

  const {
    data: notifications,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["playerNotfifications", adminId],
    queryFn: () => fetchPlayerNotifications(adminId!),
    enabled: !!adminId,
  });

  console.log("Error iz notifikacija - ", error);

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
        <>
          <GoBackMain title={"Notifikacije"} />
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
        </>
      ) : (
        <>
          <GoBackMain title={"Notifikacije"} />
          <NoNotifications />
        </>

      )}
    </AppSafeAreaView>
  );
};

export default Notifications;
