import { useDispatch, useSelector } from 'react-redux'
import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { hideToast } from '../../store/features/toastSlice'
import styles from './Toast.module.css'

function Toast() {
  const dispatch = useDispatch()
  const { pathname } = useLocation()

  const { id, message, type, link } = useSelector(
    (state) => state.toast
  )

  useEffect(() => {
    if (!message) return

    const timer = setTimeout(() => {
      dispatch(hideToast())
    }, link ? 5000 : 3000) // Con enlace, más tiempo para pulsarlo

    return () => clearTimeout(timer)
  }, [id, message, link, dispatch])

  // Sobra si ya estamos en la página a la que lleva
  if (!message || link?.to === pathname) {
    return null
  }

  function handleClose() {
    dispatch(hideToast())
  }

  return (
    <div
      className={`${styles.toast} ${styles[type]}`}
      role="status"
      aria-live="polite"
    >
      <p>{message}</p>

      {link && (
        <Link
          to={link.to}
          className={styles.link}
          onClick={handleClose}
        >
          {link.label}
        </Link>
      )}

      <button
        type="button"
        onClick={handleClose}
        aria-label="Cerrar notificación"
      >
        ×
      </button>
    </div>
  )
}

export default Toast