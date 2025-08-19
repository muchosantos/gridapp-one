import { setSubscribed } from "@/store/notificationSlice";
import { AppDispatch } from "@/store/store";
import { queryClient } from "@/utils/queryClient";
import { supabase } from "@/utils/supabase";

// Čuvamo reference da sprečimo dupli subscribe
let currentChannel: ReturnType<typeof supabase.channel> | null = null;

export const subscribeToNotifications =
  (userId: string) => async (dispatch: AppDispatch) => {
    try {
      // Ako već postoji aktivan kanal, otkači ga
      if (currentChannel) {
        await currentChannel.unsubscribe();
        console.log("🔌 Prethodni kanal otkačen");
      }

      const channel = supabase
        .channel(`user_receipts_${userId}`)
        .on(
          "postgres_changes",
          {
            event: "*",
            schema: "public",
            table: "reservation_receipts",
            filter: `user_id=eq.${userId}`,
          },
          (payload) => {
            console.log("📩 Nova notifikacija:", payload);
            console.log("User ID iz STN - ", userId);
            // Ovde možeš dispatch-ovati addNotification(payload.new)
            queryClient.invalidateQueries({
              queryKey: ["playerReservations", userId],
            });

            queryClient.invalidateQueries({
              queryKey: ["fetchBadge", userId],
            });
          }
        )
        .subscribe((status) => {
          if (status === "SUBSCRIBED") {
            console.log(
              "✅ Subscribed na reservation_receipts za usera:",
              userId
            );
            dispatch(setSubscribed(true));
            currentChannel = channel;
          } else {
            console.warn("⚠️ Problem sa subscription statusom:", status);
          }
        });
    } catch (err) {
      console.error("❌ Greška pri subscribovanju:", err);
    }
  };

// Pomoćna funkcija za čišćenje kada treba
export const unsubscribeFromNotifications = async () => {
  if (currentChannel) {
    await currentChannel.unsubscribe();
    console.log("🔕 Kanal za notifikacije otkačen");
    currentChannel = null;
  }
};
