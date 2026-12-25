import { Link } from 'react-router-dom'
import ButtonAddToCart from '../ButtonAddToCart/ButtonAddToCart'
import ButtonWishlist from '../ButtonWishlist/ButtonWishlist'
import { formatPrice } from '../../utils/formatPrice'
import styles from './ProductCardWish.module.css'

function ProductCardWish({ product }) {
  const productId = product.id

  return (
    <article className={styles.card}>

      <Link
        to={`/products/${productId}`}
        className={styles.imageContainer}
      >
        <img
          src={product.imageUrl}
          alt={product.name}
          className={styles.image}
        />
      </Link>

      <div className={styles.productHeader}>
        <p
          className={
            product.stock > 0
              ? styles.stockOk
              : styles.stockNo
          }
        >
          {product.stock > 0 ? 'En stock' : 'Sin stock'}
        </p>

        <ButtonWishlist product={product} />
      </div>

      <Link
        to={`/products/${productId}`}
        className={styles.productInfo}
      >
        <h2 className={styles.title}>
          {product.name}
        </h2>

        <p className={styles.description}>
          {product.description}
        </p>
      </Link>

      <div className={styles.productFooter}>
        <h3 className={styles.price}>
          {formatPrice(product.price)}
        </h3>

        <ButtonAddToCart product={product} size="small" />
      </div>

    </article>
  )
}

export default ProductCardWish