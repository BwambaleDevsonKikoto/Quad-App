import { createSlice, current } from "@reduxjs/toolkit";

const initialThemeState = {
  theme: {
    currentTheme: "",
  },
};

const themeSlice = createSlice({
  name: "theme",
  initialState: initialThemeState,
  reducers: {
    changeTheme(prevState, action) {
      prevState.currentTheme = action.payload;
    },
  },
});
export const { changeTheme } = themeSlice.actions;
export default themeSlice.reducer;
