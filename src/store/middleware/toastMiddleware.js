import { showError, showToast } from "../features/toastSlice";

const toastActions = [
  "auth/logout/rejected",
  "cart/addProduct/rejected",
  "cart/updateQuantity/rejected",
  "cart/removeProduct/rejected",
  "cart/checkout/rejected",
  "wishlist/addProduct/rejected",
  "wishlist/removeProduct/rejected",
];

const toastMiddleware = (store) => (next) => (action) => {
  const result = next(action);

  if (action.type === "cart/addProduct/fulfilled") {
    store.dispatch(
      showToast({
        message: "Añadido al carrito",
        type: "success",
        link: { to: "/cart", label: "Ver carrito" },
      }),
    );
  }

  if (!toastActions.includes(action.type)) {
    return result;
  }

  const message = action.payload?.message;

  if (message) {
    store.dispatch(showError(message));
  }

  return result;
};

export default toastMiddleware;
