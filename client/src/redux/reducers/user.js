import { createSlice } from "@reduxjs/toolkit";

const initialAccountState = {
  isLoggedin: false,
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
      prevState.isLoggedin = true;
    },
    logout(prevState, action) {
      prevState.isLoggedin = false;
      prevState.user = initialAccountState.user;
    },
  },
});
export const { login, logout } = accountSlice.actions;
export default accountSlice.reducer;
