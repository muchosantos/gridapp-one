import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface WorkingHours {
  from: string;
  to: string;
}

interface AdminState {
  id: string | null;
  name: string | null;
  location: string | null;
  phone_number: string | null;
  email: string | null;
  profile_image: string | null;
  cover_image: string | null;
  working_hours: WorkingHours[] | null;
  sport: string | null;
  // ovo ce ovamo da bude niz tournamnets id-a
  tournaments: any[]; // možeš kasnije precizirati tip ako znaš strukturu
  created_at: string | null;
  courtsQuantity:number | null;
  price_per_hour: number | null;
  longitude:number | null;
  latitude: number | null
}

const initialState: AdminState = {
  id: null,
  name: null,
  location: null,
  phone_number: null,
  email: null,
  profile_image: null,
  cover_image: null,
  working_hours: null,
  sport: null,
  tournaments: [],
  created_at: null,
  courtsQuantity: null,
  price_per_hour:null,
  longitude:null,
  latitude:null
};

const adminSlice = createSlice({
  name: "admin",
  initialState,
  reducers: {
    setAdmin(state, action: PayloadAction<AdminState>) {
      return action.payload;
    },
    clearAdmin() {
      return initialState;
    },
  },
});

export const { setAdmin, clearAdmin } = adminSlice.actions;
export default adminSlice.reducer;
