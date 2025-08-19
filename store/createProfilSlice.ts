import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface CreateProfilState {
  id: string | undefined;
  full_name: string | null;
  preferred_hand: string | null;
  favorite_surface: string | null;
  preferred_play_time: string | null;
  preferred_match_type: string | null;
  height: string | null;
  email: string | undefined;
  score: number | undefined;
  xp: number | undefined;
  fitness_level: string | undefined;
  profile_image: string | null;
  gender: string | undefined;
  dob: string | undefined;
  role: string | undefined;
  matches_won: number | undefined;
  matches_lost: number | undefined;
  matches_played: number | undefined;
  location:string | undefined
}

const initialState: CreateProfilState = {
  id: undefined,
  full_name: null,
  preferred_hand: null,
  favorite_surface: null,
  preferred_play_time: null,
  preferred_match_type: null,
  height: null,
  email: undefined,
  score: undefined,
  xp: undefined,
  fitness_level: undefined,
  profile_image: null,
  gender: undefined,
  dob: undefined,
  role: "player",
  matches_lost: undefined,
  matches_played:undefined,
  matches_won:undefined,
  location:undefined
};

const createProfilSlice = createSlice({
  name: "createProfil",
  initialState,
  reducers: {
    setCreateProfile: (
      state,
      action: PayloadAction<Partial<CreateProfilState>>
    ) => {
      Object.assign(state, action.payload);
    },
    clearCreateProfile() {
      return initialState;
    },
  },
});

export const { setCreateProfile, clearCreateProfile } =
  createProfilSlice.actions;
export default createProfilSlice.reducer;
