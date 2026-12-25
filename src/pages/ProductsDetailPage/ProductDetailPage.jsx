import { useParams } from "react-router-dom";
import { useState } from "react";
import { useSelector } from "react-redux";
import { useProduct } from "../../hooks/useProduct";
import ButtonAddToCart from "../../components/ButtonAddToCart/ButtonAddToCart";
import ButtonBack from "../../components/ButtonBack/ButtonBack.jsx";
import ButtonWishlist from "../../components/ButtonWishlist/ButtonWishlist";
import QuantityControl from "../../components/QuantityControl/QuantityControl";
import ReviewList from "../../components/ReviewList/ReviewList";
import StatusMessage from "../../components/StatusMessage/StatusMessage";
import { formatPrice } from "../../utils/formatPrice";
import styles from "./ProductDetailPage.module.css";

function ProductDetailPage() {
  const { productId } = useParams();

  const {
    product,
    loading,
    error
  } = useProduct(productId);

  const [quantity, setQuantity] = useState(1);

  const { user } = useSelector((state) => state.auth);

  if (loading) {
    return (
      <main className="page">
        <div className="container">
          <StatusMessage
            title="Cargando producto..."
          />
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="page">
        <div className="container">
          <StatusMessage
            title={
              error.status === 404
                ? "Producto no encontrado"
                : "Ha ocurrido un error"
            }
            description={
              error.status === 404
                ? "Prueba buscando algún otro producto"
                : error
            }
            variant="error"
          />
        </div>
      </main>
    );
  }

  if (!product) {
    return (
      <main className="page">
        <div className="container">
          <StatusMessage
            title="Producto no encontrado..."
            description="Prueba buscando algún otro producto"
          />
        </div>
      </main>
    );
  }

  const isOutOfStock = product.stock <= 0;

  const buyControls = (
    <>
      <QuantityControl
        quantity={quantity}
        max={product.stock}
        onChange={setQuantity}
      />

      <ButtonAddToCart
        product={product}
        quantity={quantity}
        className={styles.buyButton}
      />
    </>
  );

  return (
    <main className="page">
      <div className="container">

        <ButtonBack className={styles.btnBack} />

        <div className={styles.productContent}>

          <div className={styles.imageContainer}>
            <img
              src={product.imageUrl}
              alt={product.name}
              className={styles.image}
            />
          </div>

          <div className={styles.infoProduct}>

            <div className={styles.productHeader}>
              <p className={styles.label}>
                Detalle
              </p>

              <div className={styles.headerActions}>
                <p
                  className={
                    isOutOfStock
                      ? styles.stockNo
                      : styles.stockOk
                  }
                >
                  {isOutOfStock
                    ? "Sin stock"
                    : "En stock"}
                </p>

                <ButtonWishlist product={product} />
              </div>
            </div>

            <h1 className={styles.title}>
              {product.name}
            </h1>

            <p className={styles.description}>
              {product.description}
            </p>

            <p className={styles.price}>
              {formatPrice(product.price)}
            </p>

            <div className={styles.infoCart}>
              {buyControls}
            </div>

          </div>

        </div>

      </div>

      <ReviewList
        key={productId}
        productId={productId}
        user={user}
      />

      {/* En móvil los controles van en una barra pegada abajo */}
      <div className={styles.buyBar}>
        {buyControls}
      </div>

    </main>
  );
}

export default ProductDetailPage;
