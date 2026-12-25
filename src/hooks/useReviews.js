import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { getApiError } from "../utils/apiError";
import { showError } from "../store/features/toastSlice";
import * as apiReview from "../api/reviews";

const NOT_BUYER_MESSAGE = "Solo pueden opinar quienes han comprado este producto";

export function useReviews(productId) {
  const dispatch = useDispatch();

  const [reviews, setReviews] = useState([]);
  const [revLoading, setRevLoading] = useState(true);
  const [revSubmitting, setRevSubmitting] = useState(false);
  const [revError, setRevError] = useState(null);

  // Obtiene las reviews y actualiza el estado.
  // No gestiona loading ni errores para poder reutilizarla
  // después de crear, editar o eliminar una review.
  async function fetchReviews() {
    const data = await apiReview.getReviewsByProductId(productId);
    setReviews(data);
  }

  // Ejecuta un envío (crear, editar o eliminar) y refresca la lista.
  // Si falla solo avisa con un toast: revError es para fallos de carga,
  // así la lista y lo que el usuario ha escrito siguen visibles.
  async function submit(action) {
    try {
      setRevSubmitting(true);

      await action();
      await fetchReviews();
    } catch (error) {
      const { status, message } = getApiError(error);

      dispatch(showError(status === 403 ? NOT_BUYER_MESSAGE : message));
    } finally {
      setRevSubmitting(false);
    }
  }

  // No hace falta pasar productId en cada funcion porque
  // el hook ya lo conoce de manera global
  function createReview(rating, comment) {
    return submit(() => apiReview.createReview(productId, rating, comment));
  }

  function updateReview(rating, comment) {
    return submit(() => apiReview.updateReview(productId, rating, comment));
  }

  function deleteReview() {
    return submit(() => apiReview.deleteReview(productId));
  }

  // Carga inicial
  useEffect(() => {
    let ignore = false; // Evita guardar la respuesta si el componente ya no está

    async function loadReviews() {
      try {
        const data = await apiReview.getReviewsByProductId(productId);

        if (!ignore) setReviews(data);
      } catch (error) {
        if (ignore) return;

        const apiError = getApiError(error);

        setRevError(apiError);
        dispatch(showError(apiError.message));
      } finally {
        if (!ignore) setRevLoading(false);
      }
    }

    loadReviews();

    return () => {
      ignore = true;
    };
  }, [productId, dispatch]);

  return {
    reviews,
    revLoading,
    revSubmitting,
    revError,
    createReview,
    updateReview,
    deleteReview,
  };
}
