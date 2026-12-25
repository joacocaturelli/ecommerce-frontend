import { Link } from 'react-router-dom'
import Button from '../Button/Button'
import { formatPrice } from '../../utils/formatPrice'
import styles from './ProductCardAdmin.module.css'

function ProductCardAdmin({
  product,
  busy,
  onToggle,
  onDelete
}) {
  return (
    <article className={styles.card}>

      <div className={styles.imageContainer}>
        <img
          src={product.imageUrl}
          alt={product.name}
          className={styles.image}
        />
      </div>

      <div className={styles.productHeader}>
        <p className={product.isActive ? styles.active : styles.inactive}>
          {product.isActive ? 'Activo' : 'Inactivo'}
        </p>

        <p className={styles.stock}>
          Stock: {product.stock}
        </p>
      </div>

      <div className={styles.productInfo}>
        <h2 className={styles.title}>
          {product.name}
        </h2>

        <p className={styles.description}>
          {product.description}
        </p>
      </div>

      <div className={styles.productFooter}>
        <h3 className={styles.price}>
          {formatPrice(product.price)}
        </h3>

        <div className={styles.actions}>
          <Link
            to={`/admin/products/form/${product.id}`}
            className={styles.updateButton}
          >
            Editar
          </Link>

          <Button
            onClick={() => onToggle(product)}
            disabled={busy}
            size="small"
            variant={product.isActive ? 'adminDanger' : 'common'}
          >
            {product.isActive ? 'Desactivar' : 'Activar'}
          </Button>

          {/* Solo se borran del todo los que ya están retirados de la tienda */}
          {!product.isActive && (
            <Button
              onClick={() => onDelete(product)}
              disabled={busy}
              size="small"
              variant="adminDanger"
            >
              Borrar
            </Button>
          )}
        </div>
      </div>

    </article>
  )
}

export default ProductCardAdmin