import { useSelector } from 'react-redux'
import { selectIsWakingUp } from '../../store/features/serverSlice'
import styles from './ServerNotice.module.css'

function ServerNotice() {
  const isWakingUp = useSelector(selectIsWakingUp)

  return (
    <div role="status">
      {isWakingUp && (
        <p className={styles.notice}>
          Despertando el servidor. La primera visita puede tardar hasta un minuto...
        </p>
      )}
    </div>
  )
}

export default ServerNotice
