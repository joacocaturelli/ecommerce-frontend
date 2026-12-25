import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getApiError } from "../../utils/apiError";
import * as apiCart from "../../api/cart";

export const getCartThunk = createAsyncThunk("cart/getCart", async (_, { rejectWithValue }) => {
  try {
    const cart = await apiCart.getCart();

    return cart.items;
  } catch (error) {
    return rejectWithValue(getApiError(error));
  }
});

export const addProductThunk = createAsyncThunk(
  "cart/addProduct",
  async ({ productId, quantity }, { rejectWithValue }) => {
    try {
      await apiCart.addProductToCart(productId, quantity);

      const cart = await apiCart.getCart(); // Pedimos el carrito actualizado

      return cart.items;
    } catch (error) {
      return rejectWithValue(getApiError(error));
    }
  },
);

export const removeProductThunk = createAsyncThunk(
  "cart/removeProduct",
  async (productId, { rejectWithValue }) => {
    try {
      await apiCart.removeProductToCart(productId);

      const cart = await apiCart.getCart();

      return cart.items;
    } catch (error) {
      return rejectWithValue(getApiError(error));
    }
  },
);

export const checkoutThunk = createAsyncThunk("cart/checkout", async (_, { rejectWithValue }) => {
  try {
    const result = await apiCart.cartCheckout();

    return result;
  } catch (error) {
    return rejectWithValue(getApiError(error));
  }
});

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    items: [],
    loading: false, // Carga inicial del carrito
    updating: false, // Añadir, eliminar o checkout en curso
    error: null, // Solo errores al cargar el carrito
  },
  reducers: {
    clearCart: (state) => {
      state.items = [];
    },
  },
  extraReducers: (builder) => {
    builder
      // GetCart
      .addCase(getCartThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getCartThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.items = action.payload;
      })
      .addCase(getCartThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Añadir, eliminar y checkout usan 'updating' y no guardan 'error':
      // el fallo se avisa con un toast (toastMiddleware) y el carrito sigue visible

      // AddProduct
      .addCase(addProductThunk.pending, (state) => {
        state.updating = true;
      })
      .addCase(addProductThunk.fulfilled, (state, action) => {
        state.updating = false;
        state.error = null;
        state.items = action.payload;
      })
      .addCase(addProductThunk.rejected, (state) => {
        state.updating = false;
      })

      // RemoveProduct
      .addCase(removeProductThunk.pending, (state) => {
        state.updating = true;
      })
      .addCase(removeProductThunk.fulfilled, (state, action) => {
        state.updating = false;
        state.error = null;
        state.items = action.payload;
      })
      .addCase(removeProductThunk.rejected, (state) => {
        state.updating = false;
      })

      // Checkout
      .addCase(checkoutThunk.pending, (state) => {
        state.updating = true;
      })
      .addCase(checkoutThunk.fulfilled, (state) => {
        state.updating = false;
      })
      .addCase(checkoutThunk.rejected, (state) => {
        state.updating = false;
      });
  },
});

export const { clearCart } = cartSlice.actions;
export default cartSlice.reducer;
