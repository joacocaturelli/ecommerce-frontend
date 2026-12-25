import { useState } from "react";
import { createUser, updateUser } from "../../api/admin";
import { getApiError } from "../../utils/apiError";
import Button from "../Button/Button";
import PasswordInput from "../PasswordInput/PasswordInput";
import styles from "./UserForm.module.css";

// Sin 'user' crea uno nuevo. onSaved recibe el usuario guardado.
function UserForm({ user, lockRole = false, onSaved, onClose }) {
  const [values, setValues] = useState({
    name: user?.name ?? "",
    email: "",
    password: "",
    role: user?.role ?? "USER",
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  function handleChange(event) {
    const { name, value } = event.target;

    setValues((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    setSaving(true);
    setError(null);

    try {
      const { name, role } = values;
      const saved = user
        ? await updateUser(user.id, { name, ...(!lockRole && { role }) })
        : await createUser(values);

      onSaved(saved);
    } catch (error) {
      setError(getApiError(error).message);
      setSaving(false);
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <label className={styles.field}>
        Nombre
        <input
          className={styles.input}
          name="name"
          value={values.name}
          onChange={handleChange}
          autoComplete="off"
          maxLength={60}
          required
        />
      </label>

      {user ? (
        <p className={styles.hint}>{user.email}</p>
      ) : (
        <>
          <label className={styles.field}>
            Email
            <input
              className={styles.input}
              type="email"
              name="email"
              value={values.email}
              onChange={handleChange}
              autoComplete="off"
              maxLength={254}
              required
            />
          </label>

          <div className={styles.field}>
            <label htmlFor="user-password">Contraseña</label>
            <PasswordInput
              id="user-password"
              className={styles.input}
              name="password"
              value={values.password}
              onChange={handleChange}
              autoComplete="new-password"
              aria-describedby="user-password-hint"
              minLength={8}
              required
            />
          </div>

          <p id="user-password-hint" className={styles.hint}>
            Mínimo 8 caracteres. La persona puede cambiarla desde su perfil.
          </p>
        </>
      )}

      <label className={styles.field}>
        Rol
        <select
          className={styles.input}
          name="role"
          value={values.role}
          onChange={handleChange}
          disabled={lockRole}
        >
          <option value="USER">Cliente</option>
          <option value="ADMIN">Administrador</option>
        </select>
      </label>

      {error && <p className={styles.error} role="alert">{error}</p>}

      <div className={styles.actions}>
        <Button type="button" size="small" variant="outline" onClick={onClose}>
          Volver
        </Button>

        <Button type="submit" size="small" disabled={saving || !values.name.trim()}>
          {saving ? "Guardando..." : user ? "Guardar cambios" : "Crear usuario"}
        </Button>
      </div>
    </form>
  );
}

export default UserForm;
