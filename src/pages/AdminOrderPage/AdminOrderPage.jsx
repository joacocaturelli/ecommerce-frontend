import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { Link, useParams } from "react-router-dom";
import { cancelOrder, getAnyOrder } from "../../api/admin";
import { showError, showSuccess } from "../../store/features/toastSlice";
import { getApiError } from "../../utils/apiError";
import AdminLayout from "../../components/AdminLayout/AdminLayout";
import Button from "../../components/Button/Button";
import ConfirmDialog from "../../components/ConfirmDialog/ConfirmDialog";
import OrderCard from "../../components/OrderCard/OrderCard";
import styles from "../../styles/admin.module.css";

function AdminOrderPage() {
  const dispatch = useDispatch();
  const { orderId } = useParams();

  const [order, setOrder] = useState(null);
  const [error, setError] = useState(null);
  const [confirming, setConfirming] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let ignore = false;

    getAnyOrder(orderId)
      .then((data) => {
        if (!ignore) setOrder(data);
      })
      .catch((error) => {
        if (!ignore) setError(getApiError(error));
      });

    return () => {
      ignore = true;
    };
  }, [orderId]);

  async function handleCancel() {
    setBusy(true);

    try {
      setOrder(await cancelOrder(orderId));
      dispatch(showSuccess("Pedido cancelado"));
    } catch (error) {
      dispatch(showError(getApiError(error).message));

      // Lo normal es que se acabe de pagar: mostramos cómo ha quedado
      await getAnyOrder(orderId).then(setOrder).catch(() => {});
    }

    setBusy(false);
    setConfirming(false);
  }

  return (
    <AdminLayout
      title="Detalle del pedido"
      loading={!order && !error}
      error={error}
      action={<Link to="/admin/orders" className={styles.link}>← Todos los pedidos</Link>}
    >
      {order && (
        <>
          <section className={styles.row}>
            <div className={styles.info}>
              <h2 className={styles.title}>{order.user.name}</h2>
              <p className={styles.meta}>{order.user.email}</p>
            </div>

            {order.status === "PENDING" && (
              <div className={styles.actions}>
                <Button size="small" variant="adminDanger" onClick={() => setConfirming(true)}>
                  Cancelar pedido
                </Button>
              </div>
            )}
          </section>

          <OrderCard order={order} />
        </>
      )}

      {confirming && (
        <ConfirmDialog
          title="¿Cancelar este pedido?"
          description="Se cerrará su pago en Stripe y el cliente ya no podrá pagarlo. Conserva su carrito, así que puede volver a comprar."
          confirmLabel="Cancelar pedido"
          busy={busy}
          onConfirm={handleCancel}
          onClose={() => setConfirming(false)}
        />
      )}
    </AdminLayout>
  );
}

export default AdminOrderPage;
