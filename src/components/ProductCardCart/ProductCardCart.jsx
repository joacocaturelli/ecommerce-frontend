import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import {
  removeProductThunk,
  updateQuantityThunk
} from '../../store/features/cartSlice'
import QuantityControl from '../QuantityControl/QuantityControl'
import { formatPrice } from '../../utils/formatPrice'
import styles from './ProductCardCart.module.css'

// Solo avisamos cuando hay algo que impide comprar el producto
function getWarning(product, quantity) {
  if (!product.isActive) return 'No disponible'
  if (product.stock <= 0) return 'Sin stock'
  if (quantity > product.stock) return `Solo quedan ${product.stock}`

  return null
}

function ProductCardCart({ product, quantity }) {
  const dispatch = useDispatch()

  const { updating } = useSelector((state) => state.cart)

  const productId = product.id
  const warning = getWarning(product, quantity)

  function handleRemove() {
    dispatch(removeProductThunk(productId))
  }

  function handleQuantity(newQuantity) {
    dispatch(updateQuantityThunk({ productId, quantity: newQuantity }))
  }

  return (
    <article className={styles.row}>
      {/* El nombre ya enlaza a la ficha: la foto no repite el enlace al teclado */}
      <Link
        to={`/products/${productId}`}
        className={styles.imageContainer}
        tabIndex={-1}
        aria-hidden="true"
      >
        <img
          src={product.imageUrl}
          alt=""
          className={styles.image}
        />
      </Link>

      <div className={styles.info}>
        <h2 className={styles.title}>
          <Link to={`/products/${productId}`}>
            {product.name}
          </Link>
        </h2>

        <p className={styles.price}>
          {formatPrice(product.price)}
        </p>

        {warning && (
          <p className={styles.warning}>
            {warning}
          </p>
        )}
      </div>

      <button
        type="button"
        className={styles.remove}
        onClick={handleRemove}
        disabled={updating}
        aria-label={`Eliminar ${product.name} del carrito`}
      >
        Eliminar
      </button>

      <div className={styles.quantity}>
        <QuantityControl
          quantity={quantity}
          max={product.isActive ? product.stock : 0}
          onChange={handleQuantity}
          disabled={updating}
          label={` de ${product.name}`}
        />
      </div>
    </article>
  )
}

export default ProductCardCart
