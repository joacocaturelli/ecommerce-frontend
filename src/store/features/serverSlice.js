import { createSlice } from "@reduxjs/toolkit";

// Cuenta las peticiones que tardan demasiado. Render duerme el servidor
// gratuito y la primera respuesta puede tardar cerca de un minuto.
const serverSlice = createSlice({
  name: "server",
  initialState: {
    slowRequests: 0,
  },
  reducers: {
    slowRequestStarted: (state) => {
      state.slowRequests += 1;
    },
    slowRequestEnded: (state) => {
      state.slowRequests -= 1;
    },
  },
});

export const { slowRequestStarted, slowRequestEnded } = serverSlice.actions;

export const selectIsWakingUp = (state) => state.server.slowRequests > 0;

export default serverSlice.reducer;
