import { Link } from "react-router-dom";
import ProductGrid from "../../components/ProductGrid/ProductGrid";
import ProductGridSkeleton from "../../components/ProductGrid/ProductGridSkeleton";
import { useProducts } from "../../hooks/useProducts";
import { CATEGORIES } from "../../utils/categories";
import heroPhoto from "../../assets/portada.webp"; // Alexandra Iva, Unsplash
import styles from "./HomePage.module.css";

const NEWS_COUNT = 4;
const FEATURED_NAME = "Gabardina beige"; // La prenda que se parece a la de la foto

function HomePage() {
  const { products, loading } = useProducts();

  const available = products
    .filter((product) => product.stock > 0)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));

  const featured = available.find((product) => product.name === FEATURED_NAME);
  const news = available.slice(0, NEWS_COUNT);

  return (
    <main className="page">
      <section className={styles.hero}>

        <div className={styles.content}>

          <p className={styles.eyebrow}>
            Nuestra selección
          </p>

          <h1 className={styles.title}>
            Prendas, calzado y accesorios con una línea más sobria y atemporal.
          </h1>

          <p className={styles.description}>
            Descubre una selección pensada para vestir el día a día
            con equilibrio, comodidad y una estética más cuidada.
          </p>

          <Link
            to="/products"
            className={styles.cta}
          >
            Ver colección
            <span
              className={styles.arrow}
              aria-hidden="true"
            >
              →
            </span>
          </Link>

        </div>


        <div className={styles.visual}>
          <img
            className={styles.photo}
            src={heroPhoto}
            alt="Mujer con gabardina y sombrero beige"
            width={1000}
            height={1190}
          />

          {featured && (
            <Link to={`/products/${featured.id}`} className={styles.look}>
              <span>Consigue un look similar</span>
              {featured.name} →
            </Link>
          )}
        </div>

      </section>


      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Categorías</h2>

        <div className={styles.categories}>
          {CATEGORIES.map(({ value, slug, label }) => {
            const image = available.find((product) => product.category === value)?.imageUrl;

            return (
              <Link
                key={value}
                to={`/products?categoria=${slug}`}
                className={styles.category}
              >
                <span className={styles.categoryImage}>
                  {image && <img src={image} alt="" loading="lazy" />}
                </span>

                {label}
              </Link>
            );
          })}
        </div>
      </section>


      {/* Si no se pueden cargar, la portada sigue sirviendo sin ellas */}
      {(loading || news.length > 0) && (
        <section className={styles.news}>
          <div className={styles.newsHeader}>
            <h2 className={styles.sectionTitle}>Novedades</h2>

            <Link to="/products" className={styles.newsLink}>
              Ver todo
            </Link>
          </div>

          {loading
            ? <ProductGridSkeleton count={NEWS_COUNT} />
            : <ProductGrid products={news} />}
        </section>
      )}


      <section className={styles.bottomSection}>
        <div className={styles.bottomItem}>
          <span>01</span>
          <p>Selección cuidada</p>
        </div>

        <div className={styles.bottomItem}>
          <span>02</span>
          <p>Diseño atemporal</p>
        </div>

        <div className={styles.bottomItem}>
          <span>03</span>
          <p>Compra sencilla</p>
        </div>
      </section>
    </main>
  );
}

export default HomePage;
