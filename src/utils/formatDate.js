const formatter = new Intl.DateTimeFormat("es-ES", {
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
});

export function formatDate(date) {
  return formatter.format(new Date(date));
}
