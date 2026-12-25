import { useEffect, useRef } from "react";
import styles from "./Modal.module.css";

// Se muestra mientras está en pantalla: quien la usa decide cuándo.
// <dialog> ya se encarga del foco, de la tecla Escape y de bloquear el fondo.
function Modal({ title, onClose, children }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;

    dialog.showModal();

    return () => dialog.close();
  }, []);

  function handleCancel(event) {
    event.preventDefault(); // La cierra React al quitarla
    onClose();
  }

  return (
    <dialog
      ref={dialogRef}
      className={styles.modal}
      aria-labelledby="modal-title"
      onCancel={handleCancel}
    >
      <h2 id="modal-title" className={styles.title}>{title}</h2>

      {children}
    </dialog>
  );
}

export default Modal;
