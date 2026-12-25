import { useState } from "react";
import { useDispatch } from "react-redux";
import { updateMyPassword } from "../../api/auth";
import { showSuccess } from "../../store/features/toastSlice";
import { getApiError } from "../../utils/apiError";
import Button from "../Button/Button";
import PasswordInput from "../PasswordInput/PasswordInput";
import styles from "./ProfileForms.module.css";

const EMPTY = { current: "", next: "" };

function PasswordForm({ user }) {
  const dispatch = useDispatch();

  const [passwords, setPasswords] = useState(EMPTY);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  function handleChange(event) {
    const { name, value } = event.target;

    setPasswords((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    setSaving(true);
    setError(null);

    try {
      await updateMyPassword(passwords.current, passwords.next);

      dispatch(showSuccess("Contraseña actualizada"));
      setPasswords(EMPTY);
    } catch (error) {
      setError(getApiError(error).message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <h2 className={styles.title}>Cambiar contraseña</h2>

      {/* Para que el gestor de contraseñas sepa qué cuenta actualizar */}
      <input type="email" value={user.email} autoComplete="username" readOnly hidden />

      <div className={styles.field}>
        <label
          htmlFor="current-field"
          className={styles.label}
        >
          Contraseña actual
        </label>

        <PasswordInput
          id="current-field"
          className={styles.input}
          name="current"
          value={passwords.current}
          onChange={handleChange}
          disabled={saving}
          autoComplete="current-password"
          required
        />
      </div>

      <div className={styles.field}>
        <label
          htmlFor="next-field"
          className={styles.label}
        >
          Contraseña nueva
        </label>

        <PasswordInput
          id="next-field"
          className={styles.input}
          name="next"
          value={passwords.next}
          onChange={handleChange}
          disabled={saving}
          autoComplete="new-password"
          aria-describedby="new-password-hint"
          minLength={8}
          required
        />
      </div>

      <p id="new-password-hint" className={styles.hint}>
        Mínimo 8 caracteres. En otros dispositivos la sesión puede seguir abierta hasta 1 hora.
      </p>

      {error && <p className={styles.error} role="alert">{error}</p>}

      <Button type="submit" size="small" disabled={saving}>
        {saving ? "Guardando..." : "Cambiar contraseña"}
      </Button>
    </form>
  );
}

export default PasswordForm;
