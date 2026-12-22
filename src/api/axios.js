import axios from "axios";
import { store } from "../store/store";
import { clearAuth } from "../store/features/authSlice.js";
import { slowRequestStarted, slowRequestEnded } from "../store/features/serverSlice.js";

const SLOW_AFTER_MS = 3000;
const RETRY_DELAY_MS = 3000;
const MAX_RETRIES = 5;

// Lo que devuelven Render o el proxy de Netlify mientras el servidor arranca
const WAKING_STATUSES = [502, 503, 504];

const apiClient = axios.create({
  baseURL: "/api",
  withCredentials: true,
});

// Solo se vigilan y reintentan los GET: repetir un POST podría
// duplicar un pedido o un producto del carrito
function isGet(config) {
  return config?.method === "get";
}

// Es una clase porque axios clona los objetos planos de la configuración al
// reintentar, y todos los intentos deben compartir el mismo estado
class WakeState {
  retries = 0;
  isSlow = false;
  timer = null;
}

function startSlowTimer(config) {
  const wake = new WakeState();

  wake.timer = setTimeout(() => {
    wake.isSlow = true;
    store.dispatch(slowRequestStarted());
  }, SLOW_AFTER_MS);

  config.wake = wake;
}

function stopSlowTimer(config) {
  if (!config?.wake) return;

  clearTimeout(config.wake.timer);

  if (config.wake.isSlow) {
    store.dispatch(slowRequestEnded());
  }

  config.wake = undefined;
}

function shouldRetry(error) {
  const { config, response } = error;

  if (!isGet(config) || !config.wake || config.wake.retries >= MAX_RETRIES) {
    return false;
  }

  return !response || WAKING_STATUSES.includes(response.status);
}

apiClient.interceptors.request.use((config) => {
  if (isGet(config) && !config.wake) {
    startSlowTimer(config);
  }

  return config;
});

apiClient.interceptors.response.use(
  (response) => {
    stopSlowTimer(response.config);

    return response;
  },

  async (error) => {
    if (shouldRetry(error)) {
      error.config.wake.retries += 1;

      await new Promise((resolve) => setTimeout(resolve, RETRY_DELAY_MS));

      return apiClient(error.config);
    }

    stopSlowTimer(error.config);

    if (error.response?.status === 401 && error.config?.url !== "auth/login") {
      store.dispatch(clearAuth());
    }

    return Promise.reject(error);
  },
);

export default apiClient;
