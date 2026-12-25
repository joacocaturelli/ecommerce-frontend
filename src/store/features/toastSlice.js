import { createSlice } from "@reduxjs/toolkit";

// 'id' cambia en cada aviso: así uno repetido vuelve a contar su tiempo
const setToast = (state, { message, type, link = null }) => {
  state.id += 1;
  state.message = message;
  state.type = type;
  state.link = link;
};

const toastSlice = createSlice({
  name: "toast",
  initialState: {
    id: 0,
    message: null,
    type: null,
    link: null, // { to, label }
  },
  reducers: {
    showToast: (state, action) => {
      setToast(state, action.payload);
    },
    showSuccess: (state, action) => {
      setToast(state, { message: action.payload, type: "success" });
    },
    showError: (state, action) => {
      setToast(state, { message: action.payload, type: "error" });
    },
    showWarning: (state, action) => {
      setToast(state, { message: action.payload, type: "warning" });
    },
    showInfo: (state, action) => {
      setToast(state, { message: action.payload, type: "info" });
    },
    hideToast: (state) => {
      state.message = null;
      state.type = null;
      state.link = null;
    },
  },
});

export const { showToast, showSuccess, showError, showWarning, showInfo, hideToast } =
  toastSlice.actions;
export default toastSlice.reducer;
