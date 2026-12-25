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

export const updateQuantityThunk = createAsyncThunk(
  "cart/updateQuantity",
  async ({ productId, quantity }, { rejectWithValue }) => {
    try {
      return await apiCart.updateProductQuantity(productId, quantity);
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

const findItem = (state, productId) => state.items.find((item) => item.product.id === productId);

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    items: [],
    loading: false, // Carga inicial del carrito
    updating: false, // Añadir, cambiar cantidad, eliminar o checkout en curso
    addingId: null, // Producto que se está añadiendo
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

      // Añadir, cambiar cantidad, eliminar y checkout usan 'updating' y no guardan 'error':
      // el fallo se avisa con un toast (toastMiddleware) y el carrito sigue visible

      // AddProduct
      .addCase(addProductThunk.pending, (state, action) => {
        state.updating = true;
        state.addingId = action.meta.arg.productId;
      })
      .addCase(addProductThunk.fulfilled, (state, action) => {
        state.updating = false;
        state.addingId = null;
        state.error = null;
        state.items = action.payload;
      })
      .addCase(addProductThunk.rejected, (state) => {
        state.updating = false;
        state.addingId = null;
      })

      // UpdateQuantity: la cantidad cambia al momento y, si falla, vuelve a la anterior
      .addCase(updateQuantityThunk.pending, (state, action) => {
        const { productId, quantity } = action.meta.arg;
        const item = findItem(state, productId);

        state.updating = true;

        if (item) {
          item.previousQuantity = item.quantity;
          item.quantity = quantity;
        }
      })
      .addCase(updateQuantityThunk.fulfilled, (state, action) => {
        const item = findItem(state, action.meta.arg.productId);

        state.updating = false;

        if (item) {
          item.quantity = action.payload.quantity;
          delete item.previousQuantity;
        }
      })
      .addCase(updateQuantityThunk.rejected, (state, action) => {
        const item = findItem(state, action.meta.arg.productId);

        state.updating = false;

        if (item?.previousQuantity) {
          item.quantity = item.previousQuantity;
          delete item.previousQuantity;
        }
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
