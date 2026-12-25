import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { checkoutThunk } from "../../store/features/cartSlice";
import ProductList from "../../components/ProductList/ProductList";
import StatusMessage from "../../components/StatusMessage/StatusMessage";
import Button from "../../components/Button/Button";
import ButtonBack from "../../components/ButtonBack/ButtonBack";
import { formatPrice } from "../../utils/formatPrice";
import styles from "./CartPage.module.css";

function CartPage() {
  const dispatch = useDispatch();

  const { items, loading, updating, error } = useSelector(
    (state) => state.cart
  );

  const [redirecting, setRedirecting] = useState(false);

  // Al volver atrás desde Stripe el navegador puede restaurar la página
  // tal como estaba, con el botón todavía bloqueado
  useEffect(() => {
    function handlePageShow(event) {
      if (event.persisted) setRedirecting(false);
    }

    window.addEventListener("pageshow", handlePageShow);

    return () => window.removeEventListener("pageshow", handlePageShow);
  }, []);

  const hasUnavailable = items.some((item) => !item.product.isActive);

  const totalInCents = items.reduce((acc, item) => {
    if (!item.product.isActive) return acc;

    const priceInCents = Math.round(
      Number(item.product.price) * 100
    );

    return acc + priceInCents * item.quantity;
  }, 0);

  const total = formatPrice(totalInCents / 100);
  const isEmpty = items.length === 0;

  async function handleCheckOut() {
    try {
      setRedirecting(true);

      const order = await dispatch(
        checkoutThunk()
      ).unwrap();

      window.location.href = order.url;
    } catch {
      // toastMiddleware ya muestra el error
      setRedirecting(false);
    }
  }

  return (
    <main className="page">
      <section className="container">
        <div className={styles.productsContainer}>
          <ButtonBack />

          <header className={styles.header}>
            <p className={styles.eyebrow}>
              Tu selección
            </p>

            <h1 className={styles.title}>
              Carrito
            </h1>
          </header>

          {loading && (
            <StatusMessage
              title="Cargando productos..."
              description="Esperando respuesta del backend..."
            />
          )}

          {error && (
            <StatusMessage
              title="Ha ocurrido un error"
              description={error}
              variant="error"
            />
          )}

          {!loading && !error && isEmpty && (
            <StatusMessage
              title="Tu carrito está vacío"
              description="Añade algún producto para comenzar tu compra."
            />
          )}

          {!loading && !error && !isEmpty && (
            <>
              <ProductList
                products={items}
                cart={true}
              />

              {hasUnavailable && (
                <StatusMessage
                  title="Hay productos que ya no están disponibles"
                  description="Elimínalos del carrito para poder comprar el resto."
                  variant="warning"
                />
              )}

              <div className={styles.summary}>
                <div className={styles.total}>
                  <span>Total</span>
                  <strong>{total}</strong>
                </div>

                <Button
                  onClick={handleCheckOut}
                  className={styles.buyButton}
                  disabled={updating || redirecting || hasUnavailable}
                >
                  {redirecting ? "Redirigiendo al pago..." : "Comprar"}
                </Button>
              </div>
            </>
          )}
        </div>
      </section>
    </main>
  );
}

export default CartPage;