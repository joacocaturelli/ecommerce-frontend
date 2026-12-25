import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getSummary } from "../../api/admin";
import { getApiError } from "../../utils/apiError";
import { formatPrice } from "../../utils/formatPrice";
import AdminLayout from "../../components/AdminLayout/AdminLayout";
import styles from "./AdminPage.module.css";

function AdminPage() {
  const [summary, setSummary] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    let ignore = false;

    getSummary()
      .then((data) => {
        if (!ignore) setSummary(data);
      })
      .catch((error) => {
        if (!ignore) setError(getApiError(error));
      });

    return () => {
      ignore = true;
    };
  }, []);

  const cards = summary && [
    {
      to: "/admin/orders",
      title: "Ingresos",
      value: formatPrice(summary.revenue),
      detail: "De los pedidos pagados",
    },
    {
      to: "/admin/orders",
      title: "Pedidos",
      value: summary.orders.PAID + summary.orders.PENDING + summary.orders.CANCELLED,
      detail: `Pagados: ${summary.orders.PAID} · Pendientes: ${summary.orders.PENDING} · Cancelados: ${summary.orders.CANCELLED}`,
    },
    {
      to: "/admin/products",
      title: "Productos",
      value: summary.products.active + summary.products.inactive,
      detail: `Activos: ${summary.products.active} · Inactivos: ${summary.products.inactive}`,
    },
    {
      to: "/admin/users",
      title: "Usuarios",
      value: summary.users,
      detail: "Clientes y administradores",
    },
    {
      to: "/admin/reviews",
      title: "Reseñas",
      value: summary.reviews,
      detail: "Opiniones de los clientes",
    },
  ];

  return (
    <AdminLayout title="Administración" loading={!summary && !error} error={error}>
      {summary && (
        <>
          <section className={styles.cards}>
            {cards.map(({ to, title, value, detail }) => (
              <Link key={title} to={to} className={styles.card}>
                <h2>{title}</h2>
                <p className={styles.value}>{value}</p>
                <p className={styles.detail}>{detail}</p>
              </Link>
            ))}
          </section>

          <section className={styles.stock}>
            <h2>Poco stock</h2>

            {summary.lowStock.length === 0 ? (
              <p className={styles.detail}>
                Todos los productos activos tienen más de 5 unidades.
              </p>
            ) : (
              <ul>
                {summary.lowStock.map(({ id, name, stock }) => (
                  <li key={id}>
                    <Link to={`/admin/products/form/${id}`}>{name}</Link>
                    <span>{stock === 1 ? "1 unidad" : `${stock} unidades`}</span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </>
      )}
    </AdminLayout>
  );
}

export default AdminPage;
