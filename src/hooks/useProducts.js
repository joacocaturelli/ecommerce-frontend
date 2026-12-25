import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { getApiError } from "../utils/apiError";
import { showError } from "../store/features/toastSlice";
import * as apiProduct from "../api/products";

// Última lista del catálogo público. Al volver atrás se pinta al momento,
// que es lo que permite recuperar la posición, y se actualiza por detrás
let cachedCatalog = null;

export function useProducts() {
  const dispatch = useDispatch();

  const [products, setProducts] = useState(() => cachedCatalog ?? []); // Estado para el array de productos
  const [loading, setLoading] = useState(() => !cachedCatalog); // Estado para Loading
  const [error, setError] = useState(null); // Estado para el manejo de errores

  async function fetchProducts() {
    const data = await apiProduct.getProducts(); // Traemos los productos
    setProducts(data); // Los guardamos en products
  }

  async function createProduct(formData) {
    try {
      setLoading(true);
      setError(null);

      await apiProduct.createProduct(formData);
      await fetchProducts();
    } catch (error) {
      const apiError = getApiError(error);

      setError(apiError);
      dispatch(showError(apiError.message));

      throw error;
    } finally {
      setLoading(false);
    }
  }

  async function updateProduct(productId, formData) {
    try {
      setLoading(true);
      setError(null);

      await apiProduct.updateProduct(productId, formData);
      await fetchProducts();
    } catch (error) {
      const apiError = getApiError(error);

      setError(apiError);
      dispatch(showError(apiError.message));

      throw error;
    } finally {
      setLoading(false);
    }
  }

  // Carga inicial
  useEffect(() => {
    let ignore = false; // Evita guardar la respuesta si el componente ya no está

    async function loadProducts() {
      try {
        const data = await apiProduct.getProducts();

        cachedCatalog = data;
        if (!ignore) setProducts(data);
      } catch (error) {
        if (ignore) return;

        const apiError = getApiError(error);

        // Con una lista ya en pantalla basta el aviso: no la ocultamos
        if (!cachedCatalog) setError(apiError);
        dispatch(showError(apiError.message));
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    loadProducts();

    return () => {
      ignore = true;
    };
  }, [dispatch]);

  return {
    products,
    loading,
    error,
    createProduct,
    updateProduct,
  };
}
