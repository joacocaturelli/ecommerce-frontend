import { useMemo, useState } from "react";
import {
  useLocation,
  useNavigationType,
  useSearchParams
} from "react-router-dom";
import { useProducts } from "../../hooks/useProducts.js";
import ProductGrid from "../../components/ProductGrid/ProductGrid.jsx";
import ProductGridSkeleton from "../../components/ProductGrid/ProductGridSkeleton.jsx";
import StatusMessage from "../../components/StatusMessage/StatusMessage.jsx";
import { CATEGORIES } from "../../utils/categories.js";
import styles from "./ProductsPage.module.css";

const DEFAULT_SORT = "name";

function ProductsPage() {
  const { key: locationKey } = useLocation();
  const navigationType = useNavigationType();
  const [searchParams, setSearchParams] = useSearchParams();

  const {
    products,
    loading,
    error
  } = useProducts();

  // La categoría solo cambia con un clic, así que basta con leerla de la dirección
  const category = CATEGORIES.find(({ slug }) => slug === searchParams.get("categoria"));

  // La búsqueda y el orden se copian en la dirección para no perderlos al volver
  const urlSearch = searchParams.get("q") ?? "";
  const urlSort = searchParams.get("orden") ?? DEFAULT_SORT;

  const [search, setSearch] = useState(urlSearch);
  const [sortBy, setSortBy] = useState(urlSort);
  const [syncedKey, setSyncedKey] = useState(locationKey);

  // Enlace "Colección" o botones del navegador sin salir de esta página.
  // Los cambios que hacemos nosotros al escribir son siempre REPLACE
  if (locationKey !== syncedKey) {
    setSyncedKey(locationKey);

    if (navigationType !== "REPLACE") {
      setSearch(urlSearch);
      setSortBy(urlSort);
    }
  }

  function updateFilters(newSearch, newSort, newCategory = category) {
    setSearch(newSearch);
    setSortBy(newSort);

    const params = {};
    if (newCategory) params.categoria = newCategory.slug;
    if (newSearch) params.q = newSearch;
    if (newSort !== DEFAULT_SORT) params.orden = newSort;

    setSearchParams(params, { replace: true, preventScrollReset: true });
  }

  const visibleProducts = useMemo(() => {
    return products
      .filter((product) =>
        (!category || product.category === category.value) &&
        product.name
          .toLowerCase()
          .includes(search.toLowerCase())
      )
      .sort((a, b) => {
        if (sortBy === "priceMin") {
          return a.price - b.price;
        }

        if (sortBy === "priceMax") {
          return b.price - a.price;
        }

        return a.name.localeCompare(b.name);
      });
  }, [products, search, sortBy, category]);

  return (
    <main className="page">
      <section className={styles.hero}>

        <div className={styles.header}>
          <h1>Productos</h1>
        </div>

        <div className={styles.filters}>

          <label
            htmlFor="search"
            className={styles.srOnly}
          >
            Buscar productos
          </label>

          <input
            className={styles.input}
            type="search"
            id="search"
            placeholder="Buscar productos..."
            value={search}
            onChange={(event) =>
              updateFilters(event.target.value, sortBy)
            }
          />


          <label
            htmlFor="sort"
            className={styles.srOnly}
          >
            Ordenar productos
          </label>

          <select
            id="sort"
            className={styles.select}
            value={sortBy}
            onChange={(event) =>
              updateFilters(search, event.target.value)
            }
          >
            <option value="name">
              Nombre
            </option>

            <option value="priceMax">
              Precio: mayor a menor
            </option>

            <option value="priceMin">
              Precio: menor a mayor
            </option>
          </select>

        </div>

        <div
          className={styles.categories}
          role="group"
          aria-label="Categorías"
        >
          {[undefined, ...CATEGORIES].map((option) => (
            <button
              key={option?.value ?? "all"}
              type="button"
              className={styles.category}
              aria-pressed={option === category}
              onClick={() => updateFilters(search, sortBy, option ?? null)}
            >
              {option?.label ?? "Todo"}
            </button>
          ))}
        </div>
      </section>


      {loading && (
        <ProductGridSkeleton />
      )}


      {error && (
        <StatusMessage
          title="Ha ocurrido un error"
          description={error.message}
          variant="error"
        />
      )}


      {!loading && !error && (
        <ProductGrid
          products={visibleProducts}
        />
      )}
    </main>
  );
}

export default ProductsPage;
