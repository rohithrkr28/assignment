import { configureStore } from "@reduxjs/toolkit";
import onboardingReducer from "./onboardingSlice";

const store = configureStore({
  reducer: {
    onboarding: onboardingReducer,
  },
});

store.subscribe(() => {
  localStorage.setItem(
    "onboardingState",
    JSON.stringify(store.getState().onboarding)
  );
});

export default store;