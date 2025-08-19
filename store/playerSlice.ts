import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface TournamentsPlayed {
  [key: string]: any; // možeš kasnije precizirati tip strukture
}

interface PlayerState {
  id: string | null;
  full_name: string | null;
  preferred_hand: string | null;
  favorite_surface: string | null;
  preferred_play_time: string | null;
  score: number;
  xp: number;
  matches_played: number;
  matches_won: number;
  matches_lost: number;
  created_at: string | null;
  height: number | null;
  tournamentsPlayed: TournamentsPlayed | null;
  profile_image: string | null;
  fitness_level: string | null;
  gender: string | undefined;
  dob: string | undefined;
  role: string | undefined;
  email: string | undefined;
  preferred_match_type: string | undefined;
  location: string | undefined;
}

const initialState: PlayerState = {
  id: null,
  full_name: null,
  preferred_hand: null,
  favorite_surface: null,
  preferred_play_time: null,
  score: 0,
  xp: 0,
  matches_played: 0,
  matches_won: 0,
  matches_lost: 0,
  created_at: null,
  height: null,
  tournamentsPlayed: null,
  profile_image: null,
  fitness_level: null,
  gender: undefined,
  dob: undefined,
  role: undefined,
  email: undefined,
  preferred_match_type: undefined,
  location: undefined,
};

export const playerSlice = createSlice({
  name: "player",
  initialState,
  reducers: {
    setPlayer(state, action: PayloadAction<PlayerState>) {
      return action.payload;
    },
    clearPlayer() {
      return initialState;
    },
    // ovo ce posle realtime
    updatePlayerAfterMatch(state, action: PayloadAction<Partial<PlayerState>>) {
      Object.assign(state, action.payload);
    },
  },
});

export const { setPlayer, clearPlayer, updatePlayerAfterMatch } =
  playerSlice.actions;

export default playerSlice.reducer;
