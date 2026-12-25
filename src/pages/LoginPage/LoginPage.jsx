import { useState, useRef, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate, Link } from "react-router-dom";
import {
  clearAuthError,
  loginDemoThunk,
  loginThunk
} from "../../store/features/authSlice";
import { getDemoStatus } from "../../api/auth";
import PasswordInput from "../../components/PasswordInput/PasswordInput";
import StatusMessage from "../../components/StatusMessage/StatusMessage";
import Button from "../../components/Button/Button";
import styles from "./LoginPage.module.css";

function LoginPage() {
  const navigate = useNavigate();
  const { state } = useLocation(); // { from }: página desde la que se llegó
  const dispatch = useDispatch();

  const emailInputRef = useRef(null);

  const { loading, error } = useSelector(
    (state) => state.auth
  );

  const [credentials, setCredentials] = useState({
    email: "",
    password: ""
  });

  const [demoEnabled, setDemoEnabled] = useState(false);

  useEffect(() => {
    emailInputRef.current?.focus();
  }, []);

  useEffect(() => {
    let ignore = false;

    getDemoStatus()
      .then(({ enabled }) => {
        if (!ignore) setDemoEnabled(enabled);
      })
      .catch(() => {}); // Sin respuesta, no ofrecemos la demo

    return () => {
      ignore = true;
    };
  }, []);

  // El error de login y registro es el mismo en el store:
  // lo quitamos al entrar y al salir para que no pase de una página a otra
  useEffect(() => {
    dispatch(clearAuthError());

    return () => {
      dispatch(clearAuthError());
    };
  }, [dispatch]);

  function handleChange(event) {
    const { name, value } = event.target;

    setCredentials((prev) => ({
      ...prev,
      [name]: value
    }));
  }

  async function enter(thunk) {
    try {
      await dispatch(thunk).unwrap();

      // Volvemos a donde estaba, sin dejar el login en el historial
      navigate(state?.from ?? "/", { replace: true });
    } catch {
      // El error queda en el store y se muestra arriba
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    enter(loginThunk(credentials));
  }

  return (
    <main className="page">
      <section className="container">
        <div className={styles.loginContainer}>

          <div className={styles.header}>
            <p className={styles.eyebrow}>
              Mi Tiendita Online
            </p>

            <h1 className={styles.title}>
              Inicia sesión
            </h1>

            <p className={styles.description}>
              Accede a tu cuenta para continuar con tus compras.
            </p>
          </div>

          {error && (
            <StatusMessage
              title="Error"
              description={error}
              variant="error"
            />
          )}

          <form
            onSubmit={handleSubmit}
            className={styles.loginForm}
          >
            <label className={styles.field}>
              <span className={styles.label}>
                Email
              </span>

              <input
                className={styles.input}
                ref={emailInputRef}
                type="email"
                name="email"
                value={credentials.email}
                placeholder="tu@email.com"
                onChange={handleChange}
                disabled={loading}
                autoComplete="email"
                required
              />
            </label>

            <div className={styles.field}>
              <label
                htmlFor="password-field"
                className={styles.label}
              >
                Contraseña
              </label>

              <PasswordInput
                id="password-field"
                className={styles.input}
                name="password"
                value={credentials.password}
                placeholder="••••••••"
                onChange={handleChange}
                disabled={loading}
                autoComplete="current-password"
                required
              />
            </div>

            <Button
              type="submit"
              disabled={loading}
            >
              {loading
                ? "Iniciando sesión..."
                : "Iniciar sesión"}
            </Button>
          </form>

          {demoEnabled && (
            <div className={styles.demo}>
              <Button
                type="button"
                variant="outline"
                onClick={() => enter(loginDemoThunk())}
                disabled={loading}
              >
                Entrar como demo
              </Button>

              <p className={styles.description}>
                Prueba la tienda sin registrarte. La cuenta es compartida y los pagos son de prueba.
              </p>
            </div>
          )}

          <p className={styles.registerText}>
            ¿Todavía no tienes una cuenta?
          </p>

          <Link
            to="/register"
            state={state}
            className={styles.link}
          >
            Crear una cuenta
          </Link>

        </div>
      </section>
    </main>
  );
}

export default LoginPage;
