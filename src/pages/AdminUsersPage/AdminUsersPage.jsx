import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { deleteUser, getUsers } from "../../api/admin";
import { useAdminList } from "../../hooks/useAdminList";
import { userUpdated } from "../../store/features/authSlice";
import { formatDate } from "../../utils/formatDate";
import { matches } from "../../utils/matches";
import AdminLayout from "../../components/AdminLayout/AdminLayout";
import Button from "../../components/Button/Button";
import ConfirmDialog from "../../components/ConfirmDialog/ConfirmDialog";
import Modal from "../../components/Modal/Modal";
import StatusMessage from "../../components/StatusMessage/StatusMessage";
import UserForm from "../../components/UserForm/UserForm";
import styles from "../../styles/admin.module.css";

function AdminUsersPage() {
  const dispatch = useDispatch();
  const me = useSelector((state) => state.auth.user);

  const { items: users, loading, error, busy, run } = useAdminList(getUsers);

  const [search, setSearch] = useState("");
  const [role, setRole] = useState("");
  const [editing, setEditing] = useState(null); // Un usuario, o {} para crear
  const [deleting, setDeleting] = useState(null);

  const visibleUsers = users.filter(
    (user) => (!role || user.role === role) && matches(search, user.name, user.email),
  );

  function handleSaved(saved, isNew) {
    setEditing(null);

    // La cabecera muestra mi nombre
    if (saved.id === me?.id) dispatch(userUpdated({ name: saved.name }));

    // Ya está guardado: solo hay que avisar y volver a pedir la lista
    run(async () => {}, isNew ? "Usuario creado" : "Usuario actualizado");
  }

  async function handleDelete({ id }) {
    await run(() => deleteUser(id), "Usuario borrado");
    setDeleting(null);
  }

  return (
    <AdminLayout
      title="Usuarios"
      loading={loading}
      error={error}
      action={
        <Button size="small" onClick={() => setEditing({})}>
          + Crear usuario
        </Button>
      }
    >
      <div className={styles.filters}>
        <input
          className={styles.input}
          type="search"
          placeholder="Buscar por nombre o email..."
          aria-label="Buscar usuarios"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

        <select
          className={styles.select}
          aria-label="Filtrar por rol"
          value={role}
          onChange={(event) => setRole(event.target.value)}
        >
          <option value="">Todos los roles</option>
          <option value="USER">Clientes</option>
          <option value="ADMIN">Administradores</option>
        </select>
      </div>

      <p className={styles.count} role="status">
        {visibleUsers.length} de {users.length} usuarios
      </p>

      {visibleUsers.length === 0 && (
        <StatusMessage
          title="No se ha encontrado ningún usuario"
          description="Prueba con otra búsqueda o rol"
        />
      )}

      <ul className={styles.list}>
        {visibleUsers.map((user) => {
          const isMe = user.id === me?.id;

          return (
            <li key={user.id} className={styles.row}>
              <div className={styles.info}>
                <h2 className={styles.title}>
                  {user.name}
                  {user.role === "ADMIN" && (
                    <span className={`${styles.badge} ${styles.ADMIN}`}>Administrador</span>
                  )}
                  {user.isDemo && <span className={styles.badge}>Demo</span>}
                  {isMe && <span className={styles.badge}>Tú</span>}
                </h2>

                <p className={styles.meta}>{user.email}</p>

                <p className={styles.meta}>
                  Alta: {formatDate(user.createdAt)} ·{" "}
                  {user.orderCount === 1 ? "1 pedido" : `${user.orderCount} pedidos`}
                  {user.orderCount > 0 && !isMe && !user.isDemo && " (no se puede borrar)"}
                </p>
              </div>

              <div className={styles.actions}>
                <Button
                  size="small"
                  variant="outline"
                  onClick={() => setEditing(user)}
                  aria-label={`Editar a ${user.name}`}
                >
                  Editar
                </Button>

                {!isMe && !user.isDemo && user.orderCount === 0 && (
                  <Button
                    size="small"
                    variant="adminDanger"
                    onClick={() => setDeleting(user)}
                    aria-label={`Borrar a ${user.name}`}
                  >
                    Borrar
                  </Button>
                )}
              </div>
            </li>
          );
        })}
      </ul>

      {editing && (
        <Modal
          title={editing.id ? "Editar usuario" : "Crear usuario"}
          onClose={() => setEditing(null)}
        >
          <UserForm
            user={editing.id ? editing : null}
            lockRole={editing.id === me?.id || Boolean(editing.isDemo)}
            onSaved={(saved) => handleSaved(saved, !editing.id)}
            onClose={() => setEditing(null)}
          />
        </Modal>
      )}

      {deleting && (
        <ConfirmDialog
          title={`¿Borrar a ${deleting.name}?`}
          description={`Se borrará la cuenta ${deleting.email} con su carrito y sus favoritos. Sus reseñas se quedan como «Usuario eliminado». No se puede deshacer.`}
          confirmLabel="Borrar usuario"
          busy={busy}
          onConfirm={() => handleDelete(deleting)}
          onClose={() => setDeleting(null)}
        />
      )}
    </AdminLayout>
  );
}

export default AdminUsersPage;
