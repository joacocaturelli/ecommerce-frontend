import { useState } from "react";
import styles from "./PasswordInput.module.css";

function PasswordInput({ className = "", disabled, ...props }) {
  const [visible, setVisible] = useState(false);

  return (
    <span className={styles.wrapper}>
      <input
        className={`${className} ${styles.input}`}
        type={visible ? "text" : "password"}
        disabled={disabled}
        // Visible es un texto normal: sin esto el móvil lo corrige y pone mayúsculas
        autoCapitalize="none"
        autoCorrect="off"
        spellCheck={false}
        {...props}
      />

      <button
        type="button"
        className={styles.toggle}
        onClick={() => setVisible((current) => !current)}
        disabled={disabled}
        aria-label={visible ? "Ocultar contraseña" : "Mostrar contraseña"}
      >
        {visible ? "Ocultar" : "Mostrar"}
      </button>
    </span>
  );
}

export default PasswordInput;
