import { createSlice } from "@reduxjs/toolkit";

const savedState = localStorage.getItem("onboardingState");

const initialState = savedState
  ? JSON.parse(savedState)
  : {
      isLoggedIn: false,
      currentStep: 1,
      completed: false,
      profile: {},
      songs: [],
      payment: {},
    };

const onboardingSlice = createSlice({
  name: "onboarding",
  initialState,
  reducers: {
    loginSuccess(state) {
      state.isLoggedIn = true;
    },
    saveProfile(state, action) {
      state.profile = action.payload;
      state.currentStep = 2;
    },
    saveSongs(state, action) {
      state.songs = action.payload;
      state.currentStep = 3;
    },
    savePayment(state, action) {
      state.payment = action.payload;
      state.currentStep = 4;
    },
    completeOnboarding(state) {
      state.completed = true;
    },
    setStep(state, action) {
      state.currentStep = action.payload;
    },
  },
});

export const {
  loginSuccess,
  saveProfile,
  saveSongs,
  savePayment,
  completeOnboarding,
  setStep,
} = onboardingSlice.actions;

export default onboardingSlice.reducer;