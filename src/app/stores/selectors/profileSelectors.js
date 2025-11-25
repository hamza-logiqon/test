import { createSelector } from "@reduxjs/toolkit";

export const selectProfileState = (state) => state.profile;

export const selectActiveTab = createSelector(selectProfileState, (s) => s.activeTab);
export const selectUser = createSelector(selectProfileState, (s) => s.user);
export const selectProfile = createSelector(selectProfileState, (s) => s.profile);
export const selectImages = createSelector(selectProfileState, (s) => ({
  profileImg: s.profileImg,
  logoImg: s.logoImg,
  bannerImg: s.bannerImg,
}));
export const selectCustom = createSelector(selectProfileState, (s) => ({
  selectedBg: s.selectedBg,
  blur: s.blur,
  textColor: s.textColor,
  fontFamily: s.fontFamily,
}));
export const selectCrop = createSelector(selectProfileState, (s) => ({
  cropModalOpen: s.cropModalOpen,
  cropImageSrc: s.cropImageSrc,
  cropType: s.cropType,
  cropFor: s.cropFor,
}));
export const selectLoading = createSelector(selectProfileState, (s) => s.loading);