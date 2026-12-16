import { useState } from "react";
export const usePreference = () => useState("Cherry"),
  usePersistCache = () => useState([]),
  isEmoji = () => true;
export default () => "🙂";
export const AvatarCropPopup = {},
  ipcApi = {
    request: async (...args) => {
      window.saved = args;
    },
  },
  toast = {},
  checkEntityImageSize = () => true,
  prepareEntityImageBytes = () => {},
  loggerService = { withContext: () => console };
