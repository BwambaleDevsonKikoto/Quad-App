import { configureStore } from "@reduxjs/toolkit";
import accountSlice from "./reducers/user";
import themeSlice from "./reducers/theme";

const configuredStore = configureStore({
  reducer: {
    account: accountSlice,
    theme: themeSlice,
  },
  // middleware: (getDefaultMiddleware) => {
  // getDefaultMiddleware().concat(loggerMiddleware);
  // },
});

export default configuredStore;
