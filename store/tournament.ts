import { createSlice } from "@reduxjs/toolkit";

interface TournamentState {
  tournament_id: string | null;
}

const initialState: TournamentState = {
  tournament_id: null,
};

const tournamentSlice = createSlice({
  name: "notifications",
  initialState,
  reducers: {
    setTournament: (state, action) => {
      state.tournament_id = action.payload;
    },
  },
});

export const { setTournament } = tournamentSlice.actions;
export default tournamentSlice.reducer;
