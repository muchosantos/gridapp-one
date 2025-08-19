import { subscribeToNotifications } from "@/helpers/subscribeToNotifications";
import { useAppDispatch } from "@/store/store";
import { useUser } from "@clerk/clerk-expo";
import { useEffect, useRef } from "react";
import { AppState } from "react-native";

export default function ReconnectNotifications() {
  const dispatch = useAppDispatch();
  const { user } = useUser();
  const appState = useRef(AppState.currentState);

  useEffect(() => {
    const subscription = AppState.addEventListener("change", (nextAppState) => {
      if (
        appState.current.match(/inactive|background/) &&
        nextAppState === "active" &&
        user?.id
      ) {
        dispatch(subscribeToNotifications(user.id));
      }
      appState.current = nextAppState;
    });

    return () => subscription.remove();
  }, [dispatch, user?.id]);

  return null;
}
