import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface Player {
  id: string;
  name: string;
  image: string;
  score: number;
}

interface ReservationState {
  player: Player | null;
  date: string | null;
  courtId: string | null;
  clubId: string | null;
  slotIds: string[];
  clubName: string | null;
  courtName: string | null;
  reservationTimeRange: string | null;
  rival: Player | null;
  reservationType: string | null;
  matchFormat: string | null;
}

const initialState: ReservationState = {
  player: null,
  date: null,
  courtId: null,
  clubId: null,
  slotIds: [],
  clubName: null,
  courtName: null,
  reservationTimeRange: null,
  rival: null,
  reservationType: null,
  matchFormat: null,
};

const reservationSlice = createSlice({
  name: "reservation",
  initialState,
  reducers: {
    setReservation(state, action: PayloadAction<Partial<ReservationState>>) {
      Object.assign(state, action.payload);
    },
    clearReservation() {
      return initialState;
    },
  },
});

export const { setReservation, clearReservation } = reservationSlice.actions;

export default reservationSlice.reducer;
