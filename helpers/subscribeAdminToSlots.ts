import { AppDispatch } from "@/store/store";
import { queryClient } from "@/utils/queryClient";
import { supabase } from "@/utils/supabase";

// da sprečimo dupli subscribe
let currentAdminChannel: ReturnType<typeof supabase.channel> | null = null;

export const subscribeToCourtSlots =
  (adminId: string) => async (dispatch: AppDispatch) => {
    try {
      // Ako već postoji aktivan kanal, otkači ga
      if (currentAdminChannel) {
        await currentAdminChannel.unsubscribe();
        console.log("🔌 Prethodni kanal (admin) otkačen");
      }

      const channel = supabase
        .channel(`admin_court_slots_${adminId}`)
        .on(
          "postgres_changes",
          {
            event: "*", // INSERT | UPDATE | DELETE
            schema: "public",
            table: "court_slots",
            // filtriramo samo slotove koji pripadaju ovom adminu
            filter: `court_id.in.(select id from courts where admin_id = '${adminId}')`,
          },
          (payload) => {
            console.log("📩 Novi event na court_slots:", payload);

            // refresh query za klub (adminId je key)
            queryClient.invalidateQueries({
              queryKey: ["club", adminId],
            });
          }
        )
        .subscribe((status) => {
          if (status === "SUBSCRIBED") {
            console.log("✅ Subscribed na court_slots za admina:", adminId);
            currentAdminChannel = channel;
          } else {
            console.warn("⚠️ Problem sa subscription statusom:", status);
          }
        });
    } catch (err) {
      console.error("❌ Greška pri subscribovanju admina:", err);
    }
  };

export const unsubscribeFromCourtSlots = async () => {
  if (currentAdminChannel) {
    await currentAdminChannel.unsubscribe();
    console.log("🔕 Kanal za court_slots otkačen");
    currentAdminChannel = null;
  }
};
