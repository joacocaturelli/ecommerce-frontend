import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import { addProductThunk } from "../../store/features/cartSlice";
import Button from "../Button/Button";

function ButtonAddToCart({ product, quantity = 1, ...props }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const { user } = useSelector((state) => state.auth);
  const isAdding = useSelector((state) => state.cart.addingId === product.id);

  function handleClick() {
    if (!user) {
      navigate("/login", { state: { from: location } });
      return;
    }

    dispatch(addProductThunk({ productId: product.id, quantity }));
  }

  return (
    <Button
      onClick={handleClick}
      disabled={product.stock <= 0 || isAdding}
      {...props}
    >
      {isAdding ? "Añadiendo..." : "Añadir al carrito"}
    </Button>
  );
}

export default ButtonAddToCart;
