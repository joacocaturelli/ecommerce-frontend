import { useState } from "react";
import { Link } from "react-router-dom";
import { deleteReviewById, getAllReviews } from "../../api/admin";
import { useAdminList } from "../../hooks/useAdminList";
import { formatDate } from "../../utils/formatDate";
import { matches } from "../../utils/matches";
import AdminLayout from "../../components/AdminLayout/AdminLayout";
import Button from "../../components/Button/Button";
import ConfirmDialog from "../../components/ConfirmDialog/ConfirmDialog";
import StarRating from "../../components/StarRating/StarRating";
import StatusMessage from "../../components/StatusMessage/StatusMessage";
import styles from "../../styles/admin.module.css";

function AdminReviewsPage() {
  const { items: reviews, loading, error, busy, run } = useAdminList(getAllReviews);

  const [search, setSearch] = useState("");
  const [rating, setRating] = useState("");
  const [deleting, setDeleting] = useState(null);

  const visibleReviews = reviews.filter(
    (review) =>
      (!rating || review.rating === Number(rating)) &&
      (!search.trim() ||
        matches(
          search,
          review.comment,
          review.product?.name,
          review.user?.name,
          review.user?.email,
        )),
  );

  async function handleDelete({ id }) {
    await run(() => deleteReviewById(id), "Reseña borrada");
    setDeleting(null);
  }

  return (
    <AdminLayout title="Reseñas" loading={loading} error={error}>
      <div className={styles.filters}>
        <input
          className={styles.input}
          type="search"
          placeholder="Buscar por producto, autor o texto..."
          aria-label="Buscar reseñas"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

        <select
          className={styles.select}
          aria-label="Filtrar por estrellas"
          value={rating}
          onChange={(event) => setRating(event.target.value)}
        >
          <option value="">Todas las estrellas</option>
          {[5, 4, 3, 2, 1].map((stars) => (
            <option key={stars} value={stars}>
              {stars === 1 ? "1 estrella" : `${stars} estrellas`}
            </option>
          ))}
        </select>
      </div>

      <p className={styles.count} role="status">
        {visibleReviews.length} de {reviews.length} reseñas
      </p>

      {visibleReviews.length === 0 && (
        <StatusMessage
          title={reviews.length ? "No se ha encontrado ninguna reseña" : "Todavía no hay reseñas"}
          description={reviews.length ? "Prueba con otra búsqueda o valoración" : null}
        />
      )}

      <ul className={styles.list}>
        {visibleReviews.map((review) => (
          <li key={review.id} className={styles.row}>
            <div className={styles.info}>
              <h2 className={styles.title}>
                {review.product ? (
                  <Link to={`/products/${review.product.id}`} className={styles.link}>
                    {review.product.name}
                  </Link>
                ) : (
                  "Producto eliminado"
                )}
                <StarRating rating={review.rating} />
              </h2>

              <p>{review.comment || "Sin comentario"}</p>

              <p className={styles.meta}>
                {review.user ? `${review.user.name} (${review.user.email})` : "Usuario eliminado"} ·{" "}
                {formatDate(review.createdAt)}
              </p>
            </div>

            <div className={styles.actions}>
              <Button
                size="small"
                variant="adminDanger"
                onClick={() => setDeleting(review)}
                aria-label={`Borrar la reseña de ${review.user?.name ?? "usuario eliminado"}`}
              >
                Borrar
              </Button>
            </div>
          </li>
        ))}
      </ul>

      {deleting && (
        <ConfirmDialog
          title="¿Borrar esta reseña?"
          description={`Es de ${deleting.user?.name ?? "un usuario eliminado"} sobre ${deleting.product?.name ?? "un producto eliminado"}. No se puede deshacer.`}
          confirmLabel="Borrar reseña"
          busy={busy}
          onConfirm={() => handleDelete(deleting)}
          onClose={() => setDeleting(null)}
        />
      )}
    </AdminLayout>
  );
}

export default AdminReviewsPage;
