import { useState } from "react";
import { Link } from "react-router-dom";
import { getAllOrders } from "../../api/admin";
import { useAdminList } from "../../hooks/useAdminList";
import { formatDate } from "../../utils/formatDate";
import { formatPrice } from "../../utils/formatPrice";
import { matches } from "../../utils/matches";
import { getOrderStatus } from "../../utils/orderStatus";
import AdminLayout from "../../components/AdminLayout/AdminLayout";
import StatusMessage from "../../components/StatusMessage/StatusMessage";
import styles from "../../styles/admin.module.css";

const STATUSES = ["PENDING", "PAID", "CANCELLED"];

function AdminOrdersPage() {
  const { items: orders, loading, error } = useAdminList(getAllOrders);

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");

  const visibleOrders = orders.filter(
    (order) =>
      (!status || order.status === status) &&
      matches(search, order.id, order.user.name, order.user.email),
  );

  return (
    <AdminLayout title="Pedidos" loading={loading} error={error}>
      <div className={styles.filters}>
        <input
          className={styles.input}
          type="search"
          placeholder="Buscar por cliente o número..."
          aria-label="Buscar pedidos"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

        <select
          className={styles.select}
          aria-label="Filtrar por estado"
          value={status}
          onChange={(event) => setStatus(event.target.value)}
        >
          <option value="">Todos los estados</option>
          {STATUSES.map((value) => (
            <option key={value} value={value}>{getOrderStatus(value)}</option>
          ))}
        </select>
      </div>

      <p className={styles.count} role="status">
        {visibleOrders.length} de {orders.length} pedidos
      </p>

      {visibleOrders.length === 0 && (
        <StatusMessage
          title={orders.length ? "No se ha encontrado ningún pedido" : "Todavía no hay pedidos"}
          description={orders.length ? "Prueba con otra búsqueda o estado" : null}
        />
      )}

      <ul className={styles.list}>
        {visibleOrders.map((order) => {
          const units = order.items.reduce((sum, item) => sum + item.quantity, 0);

          return (
            <li key={order.id} className={styles.row}>
              <div className={styles.info}>
                <h2 className={styles.title}>
                  {formatPrice(order.total)}
                  <span className={`${styles.badge} ${styles[order.status]}`}>
                    {getOrderStatus(order.status)}
                  </span>
                </h2>

                <p>{order.user.name} ({order.user.email})</p>

                <p className={styles.meta}>
                  {formatDate(order.createdAt)} · {units === 1 ? "1 artículo" : `${units} artículos`} ·{" "}
                  #{order.id.slice(0, 8)}
                </p>
              </div>

              <Link
                to={`/admin/orders/${order.id}`}
                className={styles.link}
                aria-label={`Ver el pedido de ${order.user.name} del ${formatDate(order.createdAt)}`}
              >
                Ver detalle
              </Link>
            </li>
          );
        })}
      </ul>
    </AdminLayout>
  );
}

export default AdminOrdersPage;
