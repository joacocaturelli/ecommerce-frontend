import { useState } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import Button from "../Button/Button"
import styles from './ReviewForm.module.css'

const STARS = [1, 2, 3, 4, 5]

function ReviewForm({ review, onCreate, onUpdate, user, submitting }) {
  const navigate = useNavigate()
  const location = useLocation()

  const [rating, setRating] = useState(review?.rating ?? 0)
  const [comment, setComment] = useState(review?.comment ?? '')

  async function handleSubmit(event) {
    event.preventDefault()

    if (!user) {
      navigate('/login', { state: { from: location } })
      return
    }

    if (review) {
      await onUpdate(rating, comment)
    } else {
      await onCreate(rating, comment)
    }
  }

  if (user?.isDemo) {
    return (
      <p className={styles.hint}>
        La cuenta demo no puede publicar reviews.
      </p>
    )
  }

  return (
    <form
      className={styles.form}
      onSubmit={handleSubmit}
    >
      {!review && (
        <p className={styles.hint}>
          Solo pueden opinar quienes han comprado este producto.
        </p>
      )}

      <fieldset
        className={styles.rating}
        disabled={submitting}
      >
        <legend className={styles.label}>
          Valoración:
        </legend>

        <div className={styles.stars}>
          {STARS.map((value) => (
            <label
              key={value}
              className={value <= rating ? styles.starFilled : styles.star}
            >
              <input
                className={styles.starInput}
                name="rating"
                type="radio"
                value={value}
                checked={rating === value}
                onChange={() => setRating(value)}
                aria-label={`${value} de 5`}
                required
              />
              <span aria-hidden="true">
                {value <= rating ? '★' : '☆'}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <label className={styles.field}>
        <span className={styles.label}>
          Comentario:
        </span>

        <textarea
          className={styles.input}
          name="comment"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          maxLength={1000}
          disabled={submitting}
          placeholder="Comenta qué te pareció el producto"
        />
      </label>

      <Button
        type="submit"
        size="small"
        disabled={submitting}
      >
        {review ? 'Actualizar review' : 'Publicar review'}
      </Button>
    </form>
  )
}

export default ReviewForm