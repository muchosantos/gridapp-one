import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface PlayerState {
  id: string | null;
  full_name: string | null;
  image: string | null;
  score: number | null;
  hand: string;
  surface: string;
  location: string;
  height: number;
  fitness: string;
  winRate: string;
}

interface MatchState {
  reservation_id: string | null;
  date: string | null;
  time: string | null;
  matchType: string | null;
  courtName: string | null;
  clubName: string | null;
  clubId: string | null;
  surface: string | null;
  indoor: boolean | null;
  player: PlayerState | null;
  rival: PlayerState | null;
  reservationStatus: string | null;
  result: Record<string, number> | null;
}

const initialState: MatchState = {
  reservation_id: null,
  date: null,
  time: null,
  matchType: null,
  courtName: null,
  clubName: null,
  clubId: null,
  surface: null,
  indoor: null,
  player: null,
  rival: null,
  reservationStatus: null,
  result: null,
};

export const matchSlice = createSlice({
  name: "match",
  initialState,
  reducers: {
    setMatch: (state, action: PayloadAction<Partial<MatchState>>) => {
      Object.assign(state, action.payload);
    },
    clearMatch: () => {
      return initialState;
    },
  },
});

export const { setMatch, clearMatch } = matchSlice.actions;
export default matchSlice.reducer;
