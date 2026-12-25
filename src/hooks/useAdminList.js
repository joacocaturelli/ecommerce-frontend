import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { getApiError } from "../utils/apiError";
import { showError, showSuccess } from "../store/features/toastSlice";

// Lista de un apartado del panel. 'load' la pide a la API y debe ser siempre
// la misma función. 'run' ejecuta una acción y vuelve a pedir la lista sin
// quitarla de la pantalla, para no perder la posición.
export function useAdminList(load) {
  const dispatch = useDispatch();

  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let ignore = false; // Evita guardar la respuesta si el componente ya no está

    load()
      .then((data) => {
        if (!ignore) setItems(data);
      })
      .catch((error) => {
        if (!ignore) setError(getApiError(error));
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [load]);

  // Devuelve si ha salido bien. Si falla, avisa y la lista se queda como estaba
  async function run(action, successMessage) {
    setBusy(true);

    try {
      await action();
      dispatch(showSuccess(successMessage));
    } catch (error) {
      dispatch(showError(getApiError(error).message));
      setBusy(false);
      return false;
    }

    try {
      setItems(await load());
    } catch (error) {
      setError(getApiError(error));
    }

    setBusy(false);
    return true;
  }

  return { items, loading, error, busy, run };
}
