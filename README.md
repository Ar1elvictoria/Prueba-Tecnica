## 🚀 Stack Tecnológico

- **Framework:** Next.js 15 (App Router)
- **Lenguaje:** TypeScript
- **Estilos:** Tailwind CSS
- **Estado Server:** TanStack Query (v5)
- **Estado Client:** Zustand
- **Tablas:** TanStack Table (v8)
- **Persistencia Local:** zustand/middleware
- **HTTP:** Axios
- **Cookies:** js-cookie & Next.js Server Actions

### 1. Autenticación y Seguridad

- Login integrado con API ReqRes.
- Manejo de **Cookies** (AccessToken accesible y RefreshToken HttpOnly simulado).
- **Middleware** para protección de rutas privadas (`/users`, `/posts`, `/books`).
- Simulación de Roles (Admin vs User) basado en el email de ingreso.

### 2. Gestión de Usuarios

- Tabla de datos robusta con **TanStack Table**.
- **Paginación real** desde servidor (ReqRes API).
- Búsqueda y filtrado en cliente.
- Selección masiva de filas (Bulk Actions UI).

### 3. Posts y Relaciones (Optimistic UI)

- Listado de posts consumiendo JSONPlaceholder.
- Navegación a detalle de post con carga de comentarios.
- **Actualizaciones Optimistas:** Al crear un post, aparece instantáneamente en la lista antes de la confirmación del servidor.
- **Favoritos:** Sistema de "Likes" persistente usando **Zustand**

### 4. Buscador de Libros

- Integración con API Open Library.
- Búsqueda con **Debounce** para optimizar peticiones.
- Filtros avanzados por Autor y Año.

## 🛠️ Instalación y Ejecución

1.  **Clonar el repositorio:**

    ```bash
    git clone https://github.com/Ar1elvictoria/Prueba-Tecnica.git
    cd nombre-del-proyecto
    ```

2.  **Instalar dependencias:**

    ```bash
    npm install
    ```

3.  **Correr el servidor de desarrollo:**
    ```bash
    npm run dev
    ```
    Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## 🔑 Credenciales de Prueba

Para ingresar al sistema, utiliza cualquiera de los usuarios provistos por ReqRes.

**Rol Admin (Simulado):**

- **Email:** `george.bluth@reqres.in`
- **Password:** `cualquier_cosa`

**Rol Usuario:**

- **Email:** `eve.holt@reqres.in`
- **Password:** `cityslicka`
