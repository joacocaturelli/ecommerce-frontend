import Button from "../Button/Button";
import Modal from "../Modal/Modal";
import styles from "./ConfirmDialog.module.css";

function ConfirmDialog({ title, description, confirmLabel, busy, onConfirm, onClose }) {
  return (
    <Modal title={title} onClose={onClose}>
      <p className={styles.description}>{description}</p>

      <div className={styles.actions}>
        {/* Primero, para que reciba el foco la opción que no borra nada */}
        <Button size="small" variant="outline" onClick={onClose}>
          Volver
        </Button>

        <Button size="small" onClick={onConfirm} disabled={busy}>
          {busy ? "Un momento..." : confirmLabel}
        </Button>
      </div>
    </Modal>
  );
}

export default ConfirmDialog;
