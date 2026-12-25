import { useEffect, useRef } from "react";
import { NavLink } from "react-router-dom";
import StatusMessage from "../StatusMessage/StatusMessage";
import styles from "./AdminLayout.module.css";

const SECTIONS = [
  { to: "/admin", label: "Resumen" },
  { to: "/admin/products", label: "Productos" },
  { to: "/admin/users", label: "Usuarios" },
  { to: "/admin/reviews", label: "Reseñas" },
  { to: "/admin/orders", label: "Pedidos" },
];

// Cabecera y navegación comunes del panel. Mientras carga o si falla,
// muestra el aviso en lugar del contenido.
function AdminLayout({ title, action, loading, error, children }) {
  const navRef = useRef(null);

  // En móvil no caben todos los apartados: deja a la vista el actual
  useEffect(() => {
    const nav = navRef.current;
    const current = nav.querySelector("[aria-current]");

    nav.scrollLeft =
      current.offsetLeft - nav.offsetLeft - (nav.clientWidth - current.offsetWidth) / 2;
  }, []);

  return (
    <main className="page">
      <section className={styles.layout}>
        <nav ref={navRef} className={styles.nav} aria-label="Administración">
          {SECTIONS.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/admin"}
              className={({ isActive }) =>
                `${styles.link} ${isActive ? styles.active : ""}`
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>

        <header className={styles.header}>
          <h1>{title}</h1>

          {action}
        </header>

        {loading && (
          <StatusMessage
            title="Cargando..."
            description="Esperando respuesta del backend..."
          />
        )}

        {error && (
          <StatusMessage
            title="Ha ocurrido un error"
            description={error.message}
            variant="error"
          />
        )}

        {!loading && !error && children}
      </section>
    </main>
  );
}

export default AdminLayout;
