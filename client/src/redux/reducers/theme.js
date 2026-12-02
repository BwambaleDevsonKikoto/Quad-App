import { createSlice } from "@reduxjs/toolkit";

const initialThemeState = {
  theme: "light",
};

const themeSlice = createSlice({
  name: "theme",
  initialState: initialThemeState,
  reducers: {
    goDark(prevState, action) {
      prevState.theme = "dark";
    },
    golight() {
      prevState.theme = "light";
    },
  },
});
export const { goDark, golight } = themeSlice.actions;
export default themeSlice.reducer;
