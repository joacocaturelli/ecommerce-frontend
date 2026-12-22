import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getOrders, getOrderById } from "../../api/orders";
import { getApiError } from "../../utils/apiError";
import { clearAuth, logOutThunk } from "./authSlice";

export const getOrdersThunk = createAsyncThunk(
  "order/getOrders",
  async (_, { rejectWithValue }) => {
    try {
      const orders = await getOrders();
      return orders;
    } catch (error) {
      return rejectWithValue(getApiError(error));
    }
  },
);

export const getOrderByIdThunk = createAsyncThunk(
  "order/getOrderById",
  async (orderId, { rejectWithValue }) => {
    try {
      const order = await getOrderById(orderId);
      return order;
    } catch (error) {
      return rejectWithValue(getApiError(error));
    }
  },
);

const initialState = {
  orders: [],
  currentOrder: null,
  requestedOrderId: null, // Último pedido solicitado
  loading: false,
  error: null,
};

const orderSlice = createSlice({
  name: "order",
  initialState,
  extraReducers: (builder) => {
    builder
      // GetOrders
      .addCase(getOrdersThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getOrdersThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.orders = action.payload;
      })
      .addCase(getOrdersThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // GetOrderById
      .addCase(getOrderByIdThunk.pending, (state, action) => {
        state.loading = true;
        state.error = null;
        state.requestedOrderId = action.meta.arg;
      })
      // Si mientras tanto se ha abierto otro pedido, ignoramos la respuesta antigua
      .addCase(getOrderByIdThunk.fulfilled, (state, action) => {
        if (action.meta.arg !== state.requestedOrderId) return;

        state.loading = false;
        state.error = null;
        state.currentOrder = action.payload;
      })
      .addCase(getOrderByIdThunk.rejected, (state, action) => {
        if (action.meta.arg !== state.requestedOrderId) return;

        state.loading = false;
        state.error = action.payload;
      })

      // Al cerrar sesión, o si caduca, no debe quedar ningún pedido
      // que pueda ver el siguiente usuario del navegador
      .addCase(logOutThunk.fulfilled, () => initialState)
      .addCase(clearAuth, () => initialState);
  },
});

export default orderSlice.reducer;
