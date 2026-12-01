# MongoMart

Tienda en línea desarrollada con Angular, Node.js, Express y MongoDB. Incluye catálogo y búsqueda de productos, carrito de compras, órdenes, autenticación y administración de productos.

## Requisitos

- Node.js y npm
- MongoDB instalado y en ejecución

## Instalación y ejecución

### Backend

Desde la raíz del proyecto, instala las dependencias y crea el archivo de configuración:

```bash
cd backend
npm install
cp .env.example .env
```

Configura `backend/.env` con la conexión a MongoDB y una clave para JWT:

```env
PORT=3000
MONGO_URI=mongodb://localhost:27017/mongomart-db
JWT_SECRET=escribe_aqui_una_clave_local
```

Con MongoDB en ejecución, carga los datos de ejemplo e inicia el servidor:

```bash
npm run seed
npm run dev
```

El backend estará disponible en `http://localhost:3000`.

> **Importante:** `npm run seed` reemplaza los usuarios y productos existentes y elimina las órdenes. Úsalo solo para preparar o reiniciar los datos de desarrollo.

### Frontend

Abre otra terminal desde la raíz del proyecto y ejecuta:

```bash
cd frontend
npm install
ng serve
```

Abre `http://localhost:4200` en el navegador.

## Usuarios de prueba

Al ejecutar el seeder se crean estas cuentas:

| Rol | Correo | Contraseña |
|---|---|---|
| Usuario | `user@example.com` | `user123` |
| Administrador | `admin@example.com` | `admin123` |

Estas credenciales son únicamente para desarrollo local.

## API

La API está disponible bajo `http://localhost:3000/api`:

- `POST /auth/register` y `POST /auth/login` para crear una cuenta e iniciar sesión.
- `/products` para consultar productos; crear, editar y eliminar productos requiere autenticación.
- `/orders` para consultar y crear órdenes; requiere autenticación.

## Tecnologías

- **Frontend:** Angular
- **Backend:** Node.js, Express y TypeScript
- **Base de datos:** MongoDB y Mongoose
- **Autenticación:** JWT
