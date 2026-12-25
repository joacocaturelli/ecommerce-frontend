import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import {
  addToWishlistThunk,
  removeFromWishlistThunk,
} from "../../store/features/wishlistSlice";
import styles from "./ButtonWishlist.module.css";

function ButtonWishlist({ product }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const { user } = useSelector((state) => state.auth);
  const { items } = useSelector((state) => state.wishlist);

  const isInWish = items.some((item) => item.id === product.id);

  function handleAddToWish() {
    if (!user) {
      navigate("/login", { state: { from: location } });
      return;
    }

    dispatch(addToWishlistThunk(product.id));
  }

  function handleRemoveFromWish() {
    dispatch(removeFromWishlistThunk(product.id));
  }

  return (
    <button
      type="button"
      className={`${styles.toggleFav} ${
        isInWish ? styles.active : ""
      }`}
      onClick={
        isInWish
          ? handleRemoveFromWish
          : handleAddToWish
      }
      aria-label={
        isInWish
          ? "Eliminar de favoritos"
          : "Añadir a favoritos"
      }
      aria-pressed={isInWish}
    >
      <span aria-hidden="true">
        {isInWish ? "♥" : "♡"}
      </span>
    </button>
  );
}

export default ButtonWishlist;