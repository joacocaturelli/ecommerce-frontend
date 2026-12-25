import ProductCard from "../ProductCard/ProductCard";
import StatusMessage from "../StatusMessage/StatusMessage";
import styles from './ProductGrid.module.css'

function ProductGrid({ products }) {

  if (products.length === 0) {
    return (
      <section className={`${styles.grid} ${styles.empty}`}>
        <StatusMessage
          title="No se ha encontrado ningún producto"
          description="Prueba con otra búsqueda o categoría"
        />
      </section>
    )
  }

  return (
    <section className={styles.grid}>
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
        />
      ))}
    </section>
  )
}

export default ProductGrid