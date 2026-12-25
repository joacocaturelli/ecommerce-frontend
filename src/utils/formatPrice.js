const euros = new Intl.NumberFormat("es-ES", {
  style: "currency",
  currency: "EUR",
});

// La API envía los precios como texto ("34.99") para no perder decimales
export function formatPrice(price) {
  return euros.format(Number(price));
}
