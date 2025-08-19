// src/store/store.ts
import { configureStore } from "@reduxjs/toolkit";
import { useDispatch } from "react-redux";
import AdminReducer from "./adminSlice";
import createProfileReducer from "./createProfilSlice";
import matchReducer from "./matchSlice";
import notificationsReducer from "./notificationSlice";
import PlayerProfileReducer from "./playerProfileSlice";
import playerReducer from "./playerSlice";
import reservationReducer from "./reservationSlice";
import TournamentReducer from "./tournament";

export const store = configureStore({
  reducer: {
    createProfile: createProfileReducer,
    player: playerReducer,
    reservation: reservationReducer,
    notifications: notificationsReducer,
    match: matchReducer,
    admin: AdminReducer,
    playerProfile: PlayerProfileReducer,
    tournament: TournamentReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export const useAppDispatch = () => useDispatch<AppDispatch>();
