import { useState } from "react";
import { Link } from "react-router-dom";
import {
  deleteProduct,
  getProducts,
  removeProduct,
  restoreProduct,
} from "../../api/products";
import { useAdminList } from "../../hooks/useAdminList";
import { CATEGORIES } from "../../utils/categories";
import { matches } from "../../utils/matches";
import AdminLayout from "../../components/AdminLayout/AdminLayout";
import ConfirmDialog from "../../components/ConfirmDialog/ConfirmDialog";
import ProductCardAdmin from "../../components/ProductCardAdmin/ProductCardAdmin";
import StatusMessage from "../../components/StatusMessage/StatusMessage";
import adminStyles from "../../styles/admin.module.css";
import styles from "./AdminProductPage.module.css";

const loadProducts = () => getProducts(true); // También los inactivos

const SORTS = {
  name: (a, b) => a.name.localeCompare(b.name),
  priceMax: (a, b) => b.price - a.price,
  priceMin: (a, b) => a.price - b.price,
  stock: (a, b) => a.stock - b.stock,
};

function AdminProductPage() {
  const { items: products, loading, error, busy, run } = useAdminList(loadProducts);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [active, setActive] = useState("");
  const [sortBy, setSortBy] = useState("name");
  const [deleting, setDeleting] = useState(null);

  const visibleProducts = products
    .filter(
      (product) =>
        matches(search, product.name) &&
        (!category || (product.category ?? "NONE") === category) &&
        (!active || String(product.isActive) === active),
    )
    .sort(SORTS[sortBy]);

  function handleToggle(product) {
    return product.isActive
      ? run(() => deleteProduct(product.id), "Producto desactivado")
      : run(() => restoreProduct(product.id), "Producto activado");
  }

  async function handleDelete({ id }) {
    await run(() => removeProduct(id), "Producto borrado");
    setDeleting(null);
  }

  return (
    <AdminLayout
      title="Productos"
      loading={loading}
      error={error}
      action={
        <Link to="/admin/products/form" className={styles.createButton}>
          + Crear producto
        </Link>
      }
    >
      <div className={adminStyles.filters}>
        <input
          className={adminStyles.input}
          type="search"
          placeholder="Buscar productos..."
          aria-label="Buscar productos"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

        <select
          className={adminStyles.select}
          aria-label="Filtrar por categoría"
          value={category}
          onChange={(event) => setCategory(event.target.value)}
        >
          <option value="">Todas las categorías</option>
          {CATEGORIES.map(({ value, label }) => (
            <option key={value} value={value}>{label}</option>
          ))}
          <option value="NONE">Sin categoría</option>
        </select>

        <select
          className={adminStyles.select}
          aria-label="Filtrar por estado"
          value={active}
          onChange={(event) => setActive(event.target.value)}
        >
          <option value="">Activos e inactivos</option>
          <option value="true">Activos</option>
          <option value="false">Inactivos</option>
        </select>

        <select
          className={adminStyles.select}
          aria-label="Ordenar productos"
          value={sortBy}
          onChange={(event) => setSortBy(event.target.value)}
        >
          <option value="name">Nombre</option>
          <option value="priceMax">Precio: mayor a menor</option>
          <option value="priceMin">Precio: menor a mayor</option>
          <option value="stock">Menos stock primero</option>
        </select>
      </div>

      <p className={adminStyles.count} role="status">
        {visibleProducts.length} de {products.length} productos
      </p>

      {visibleProducts.length === 0 && (
        <StatusMessage
          title="No se ha encontrado ningún producto"
          description="Prueba con otra búsqueda o cambia los filtros"
        />
      )}

      <section className={styles.grid}>
        {visibleProducts.map((product) => (
          <ProductCardAdmin
            key={product.id}
            product={product}
            busy={busy}
            onToggle={handleToggle}
            onDelete={setDeleting}
          />
        ))}
      </section>

      {deleting && (
        <ConfirmDialog
          title={`¿Borrar ${deleting.name}?`}
          description="Se borrará del todo, con sus reseñas y de los favoritos de los clientes. No se puede deshacer."
          confirmLabel="Borrar producto"
          busy={busy}
          onConfirm={() => handleDelete(deleting)}
          onClose={() => setDeleting(null)}
        />
      )}
    </AdminLayout>
  );
}

export default AdminProductPage;
