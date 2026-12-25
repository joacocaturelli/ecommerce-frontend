import gridStyles from "./ProductGrid.module.css";
import styles from "./ProductGridSkeleton.module.css";

function ProductGridSkeleton({ count = 8 }) {
  return (
    <section className={gridStyles.grid} role="status" aria-label="Cargando productos">
      {Array.from({ length: count }, (_, index) => (
        <div key={index} className={styles.card} aria-hidden="true">
          <div className={styles.image} />
          <div className={styles.line} />
          <div className={`${styles.line} ${styles.short}`} />
          <div className={styles.button} />
        </div>
      ))}
    </section>
  );
}

export default ProductGridSkeleton;
