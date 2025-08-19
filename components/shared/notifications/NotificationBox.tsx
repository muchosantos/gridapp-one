import { setMatch } from "@/store/matchSlice";
import { RootState } from "@/store/store";
import { supabase } from "@/utils/supabase";
import { useRouter } from "expo-router";
import { Pressable } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import NotificationNewForAdmin from "./NotifcationNewForAdmin";
import NotificationAdminCancellation from "./NotificationAdminCancellation";
import NotificationFinishedBox from "./NotificationFinished";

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
  const admin = useSelector((state: RootState) => state.admin);
  const adminId = admin.id;
  const router = useRouter();
  const dispatch = useDispatch();

  const handlePressNotification = async () => {
    if (!isRead) {
      try {
        await supabase
          .from("reservation_receipts")
          .update({ read: true })
          .eq("id", receipt_id)
          .eq("user_id", adminId);
        router.push("/(club)/(_match)/match");
        console.log("salji ga na match admina");
        dispatch(setMatch({ reservation_id: reservation_id }));
      } catch (error) {
        console.log(error);
      }
    } else {
      console.log("samo screen");
      router.push("/(club)/(_match)/match");
      console.log("salji ga na match admina");
      dispatch(setMatch({ reservation_id: reservation_id }));
    }
  };

  return (
    <Pressable onPress={() => handlePressNotification()}>
      {type === "new_reservation" && (
        <NotificationNewForAdmin
          timeRange={timeRange}
          date={date}
          playerImage={playerImage}
          playerName={playerName}
          isRead={isRead}
          courtName={courtName}
          createdAt={createdAt}
        />
      )}

      {type === "canceled_reservation" && (
        <NotificationAdminCancellation
          timeRange={timeRange}
          date={date}
          createdAt={createdAt}
          playerImage={playerImage}
          playerName={playerName}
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
          isAdmin={true}
        />
      )}
    </Pressable>
  );
};

export default NotificationBox;
