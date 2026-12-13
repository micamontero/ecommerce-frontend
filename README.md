# AURA Coffee Roasters ☕

E-commerce de café de especialidad desarrollado como proyecto integrador para la materia de Desarrollo Full Stack (tercera entrega).

## Descripción

AURA Coffee Roasters es una tienda online de cafés de especialidad, accesorios y kits. El frontend React está conectado a un backend propio con Express + MongoDB Atlas: autenticación real con JWT, carrito de compras, imágenes en Cloudinary y pagos con MercadoPago Checkout Pro.

## Tecnologías utilizadas

- React 19 + Vite
- React Router v8
- React Hook Form
- Axios
- Context API (`AuthContext` y `OrderContext`)
- SweetAlert2
- CSS propio con variables y diseño responsive

## Páginas

- **Home** — Banner, hero y productos destacados desde la API
- **Shop** — Catálogo completo con filtros por categoría
- **Product Detail** — Detalle de producto y botón "Agregar al carrito"
- **Carrito** — Lista de productos, subtotales, total, "Vaciar carrito" y "Finalizar compra"
- **Payment** — Páginas de resultado: success, failure y pending
- **Register / Login** — Registro y login contra el backend, con token JWT en `localStorage`
- **Admin Productos / Admin Usuarios** — CRUD protegido por rol `admin`
- **Nosotros / Contacto** — Historia del proyecto y formulario de contacto

## Instalación

```bash
git clone https://github.com/micamontero/ecommerce-frontend.git
cd ecommerce-frontend
npm install
cp .env.example .env    # completá VITE_BACKEND_URL con la URL del backend
npm run dev
```

En local, el backend se levanta en `http://localhost:3000`. Para producción, configurá `VITE_BACKEND_URL` con la URL pública del servicio de Render.

## Variables de entorno

| Variable | Descripción |
|----------|-------------|
| `VITE_BACKEND_URL` | URL base del backend (por defecto `http://localhost:3000`) |

## Usuarios de prueba

| Email | Contraseña | Rol |
|-------|-----------|-----|
| `admin@admin.com` | `1234` | admin |
| `cliente@cliente.com` | `1234` | client |

## Deploy en producción

- Frontend: https://ecommerce-frontend-mix3.onrender.com
- Backend: https://ecommerce-backend-a5r8.onrender.com
- Repositorio backend: https://github.com/micamontero/ecommerce-backend

> El plan gratuito de Render puede tardar unos segundos en responder tras inactividad.

## Desarrollado por

**Micaela Montero** — Estudiante de Desarrollo Full Stack
