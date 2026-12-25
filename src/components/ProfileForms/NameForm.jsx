import { useState } from "react";
import { useDispatch } from "react-redux";
import { updateMyName } from "../../api/auth";
import { userUpdated } from "../../store/features/authSlice";
import { showSuccess } from "../../store/features/toastSlice";
import { getApiError } from "../../utils/apiError";
import Button from "../Button/Button";
import styles from "./ProfileForms.module.css";

function NameForm({ user }) {
  const dispatch = useDispatch();

  const [name, setName] = useState(user.name);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  const newName = name.trim();

  async function handleSubmit(event) {
    event.preventDefault();

    setSaving(true);
    setError(null);

    try {
      const updated = await updateMyName(newName);

      dispatch(userUpdated({ name: updated.name }));
      dispatch(showSuccess("Nombre actualizado"));
      setName(updated.name);
    } catch (error) {
      setError(getApiError(error).message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <label className={styles.field}>
        <span className={styles.label}>Nombre</span>

        <input
          className={styles.input}
          type="text"
          name="name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          disabled={saving}
          autoComplete="name"
          maxLength={60}
          required
        />
      </label>

      <p className={styles.hint}>
        En tus reviews solo aparece tu nombre y la inicial del apellido.
      </p>

      {error && <p className={styles.error} role="alert">{error}</p>}

      <Button
        type="submit"
        size="small"
        disabled={saving || !newName || newName === user.name}
      >
        {saving ? "Guardando..." : "Guardar nombre"}
      </Button>
    </form>
  );
}

export default NameForm;
