import { createSlice } from "@reduxjs/toolkit";

interface NotificationState {
  subscribed: boolean;
}

const initialState: NotificationState = {
  subscribed: false,
};

const notificationsSlice = createSlice({
  name: "notifications",
  initialState,
  reducers: {
    setSubscribed: (state, action) => {
      state.subscribed = action.payload;
    },
  },
});

export const { setSubscribed } = notificationsSlice.actions;
export default notificationsSlice.reducer;
