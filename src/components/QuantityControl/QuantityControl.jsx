import styles from "./QuantityControl.module.css";

function QuantityControl({
  quantity,
  max,
  onChange,
  disabled = false,
  label = "",
}) {
  return (
    <div className={styles.counter}>
      <button
        type="button"
        className={styles.button}
        // Si han bajado las existencias, pasa directamente a las que quedan
        onClick={() => onChange(Math.max(1, Math.min(quantity - 1, max)))}
        disabled={disabled || quantity <= 1 || max < 1}
        aria-label={`Reducir cantidad${label}`}
      >
        −
      </button>

      <span className={styles.quantity} aria-live="polite">
        <span className={styles.srOnly}>Cantidad: </span>
        {quantity}
      </span>

      <button
        type="button"
        className={styles.button}
        onClick={() => onChange(quantity + 1)}
        disabled={disabled || quantity >= max}
        aria-label={`Aumentar cantidad${label}`}
      >
        +
      </button>
    </div>
  );
}

export default QuantityControl;
