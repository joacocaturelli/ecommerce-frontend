const labels = {
  PENDING: "Pendiente de pago",
  PAID: "Pagado",
  CANCELLED: "Cancelado",
};

export function getOrderStatus(status) {
  return labels[status] ?? status;
}
