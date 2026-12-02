import { createSlice } from "@reduxjs/toolkit";

const initialAccountState = {
  user: {
    name: "",
    photo: "",
    email: "",
    role: "",
  },
};

const accountSlice = createSlice({
  name: "account",
  initialState: initialAccountState,
  reducers: {
    login(prevState, action) {
      prevState.user = action.payload;
    },
    logout(prevState, action) {
      prevState.user = initialAccountState.user;
    },
  },
});
export const { login, logout } = accountSlice.actions;
export default accountSlice.reducer;
