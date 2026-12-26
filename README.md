# Mi Tiendita Online — Frontend

Tienda de ropa Full Stack con catálogo, carrito, pago con Stripe y panel de administración. Este repositorio contiene la web, hecha con **React**, **Vite** y **Redux Toolkit**.

**[Ver la tienda](https://mitienditaonline.netlify.app)** · [Repositorio del backend](https://github.com/joacocaturelli/ecommerce-api) · [Documentación de la API](https://backend-e-commerce-keoz.onrender.com/api/docs)

![Portada de la tienda](docs/capturas/portada.webp)

## Pruébala en un minuto

1. Abre la [tienda](https://mitienditaonline.netlify.app). El servidor es gratuito y se duerme: la primera carga puede tardar cerca de un minuto.
2. En **Iniciar sesión**, pulsa **Entrar como demo**. No hace falta registrarse.
3. Añade algo al carrito y paga con la tarjeta de prueba de Stripe: `4242 4242 4242 4242`, cualquier fecha futura y cualquier CVC. **No se cobra nada.**

La cuenta demo permite comprar y guardar favoritos, pero no cambiar su perfil ni escribir reseñas. Tampoco da acceso al panel de administración, que puedes ver en las capturas.

## Capturas

### Móvil

| Catálogo | Producto | Carrito en modo oscuro |
|---|---|---|
| ![Catálogo en móvil](docs/capturas/movil-catalogo.webp) | ![Producto en móvil](docs/capturas/movil-producto.webp) | ![Carrito en móvil](docs/capturas/movil-carrito-oscuro.webp) |

### Modo oscuro

![Catálogo en modo oscuro](docs/capturas/catalogo-oscuro.webp)

### Panel de administración

| Resumen | Usuarios |
|---|---|
| ![Resumen del panel](docs/capturas/panel-resumen.webp) | ![Gestión de usuarios](docs/capturas/panel-usuarios.webp) |

![Gestión de productos](docs/capturas/panel-productos-oscuro.webp)

Los usuarios y pedidos que aparecen en las capturas son inventados.

## Funcionalidades

**Tienda**

- Catálogo con búsqueda, categorías y orden.
- Carrito y lista de deseos.
- Pago con Stripe e historial de pedidos.
- Reseñas con estrellas.
- Registro, perfil editable y cuenta demo.
- Diseño adaptado a móvil y modo oscuro.

**Panel de administración**

- **Resumen:** ingresos, totales y productos con poco stock.
- **Productos:** crear, editar, activar, desactivar y borrar.
- **Usuarios:** crear, editar, cambiar el rol y borrar.
- **Reseñas:** buscar, filtrar y borrar.
- **Pedidos:** buscar, ver el detalle y cancelar los pendientes.

## Tecnologías

React 19, Vite, Redux Toolkit, React Router, Axios y CSS Modules. La web está desplegada en Netlify.

## Decisiones técnicas

- **Sesión en una cookie HTTP-only.** El código de la página no puede leer el token, así que un script malicioso tampoco.
- **La API se sirve desde el mismo dominio.** Netlify, y Vite en desarrollo, redirigen `/api` al backend. Así la cookie funciona también en navegadores que bloquean las de terceros.
- **Redux solo para lo que se comparte,** como la sesión, el carrito o los avisos. Lo que usa una sola pantalla vive en ella o en un hook propio.
- **Las ventanas usan `<dialog>`,** que ya resuelve el foco, la tecla Escape y el bloqueo del fondo sin librerías.
- **Los colores son variables CSS,** de modo que el modo oscuro no duplica estilos.

## Estructura

```text
src/
├── api/          Llamadas al backend
├── components/   Piezas reutilizables
├── hooks/        Lógica compartida entre pantallas
├── pages/        Una carpeta por pantalla
├── router/       Rutas públicas, privadas y de administrador
├── store/        Estado global con Redux Toolkit
├── styles/       Estilos globales y compartidos
└── utils/        Funciones de apoyo
```

## Instalación

Necesitas Node.js 24 y el [backend](https://github.com/joacocaturelli/ecommerce-api) arrancado en `http://localhost:3000`.

```bash
git clone https://github.com/joacocaturelli/ecommerce-frontend.git
cd ecommerce-frontend
npm install
npm run dev
```

No hace falta configurar nada más. Si tu backend usa otra dirección, copia `.env.example` como `.env` y cambia `API_PROXY_TARGET`.

| Comando | Qué hace |
|---|---|
| `npm run dev` | Arranca la web en desarrollo |
| `npm run lint` | Revisa el código con ESLint |
| `npm run build` | Genera la versión de producción |

GitHub Actions ejecuta el lint y el build en cada pull request.

## Créditos

Fotos de la portada, de [Unsplash](https://unsplash.com):

- Gabardina: [Alexandra Iva](https://unsplash.com/photos/aPIN2_ITQ2M)
- Vestido rojo: [sammy swae](https://unsplash.com/photos/JOKpygi5wfk)
- Camisa celeste: [GlassesShop](https://unsplash.com/photos/_u21CfGo53c)
- Abrigo gris: [aytam zaker](https://unsplash.com/photos/tbf_V04iRFA)
- Vestido floral: [arman grigoryan](https://unsplash.com/photos/IWLtGhpYt5Y)
- Bolso marrón: [Muneeb Malhotra](https://unsplash.com/photos/WRsSD_vi_Ls)

## Sobre el proyecto

Nació como proyecto del bootcamp de Desarrollo Web Full Stack de The Bridge y lo he seguido mejorando después.
