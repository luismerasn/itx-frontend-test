# ITX Mobile Store — Frontend Technical Test

Aplicación Single Page Application (SPA) desarrollada en **React** y **Vite** para la visualización, búsqueda y compra de dispositivos móviles.

## Scripts disponibles

- `npm start`: Inicia el servidor de desarrollo local (`http://localhost:5173`).
- `npm run build`: Genera el bundle optimizado para producción en la carpeta `dist/`.
- `npm test`: Ejecuta la suite de pruebas unitarias y de componentes con Vitest.
- `npm run lint`: Analiza el código estáticamente con ESLint.

## Arquitectura y decisiones técnicas

```text
src/
├── common/          # Constantes, cliente HTTP (fetch), caché con TTL, store global
├── components/      # Componentes reutilizables (Header con breadcrumbs, SearchBar, ProductCard)
├── pages/           # Vistas principales (ProductListPage, ProductDetailsPage)
├── repositories/    # Capa de acceso a datos y gestión de caché por recurso
├── router/          # Configuración de rutas SPA con React Router
└── tests/           # Configuración de entorno y tests unitarios/componentes con Vitest
```

- **Capa de datos y caché de 1 hora (`repositories/` + `common/cache.js`)**: Se aplica el patrón *Repository* para desacoplar las vistas de la API REST. Las respuestas de `/api/product` y `/api/product/:id` se almacenan en `localStorage` junto con su marca de tiempo (`timestamp`) y expiran automáticamente tras 1 hora (`3600000 ms`).
- **Estado global persistente (`common/store.jsx`)**: Gestionado mediante React Context API y sincronizado con `localStorage` para mantener el contador acumulativo de artículos del carrito entre navegaciones y recargas de página.
- **Zero dependencias innecesarias**: Estilado con CSS modular nativo (*CSS Grid* y *Flexbox* responsive) y peticiones HTTP gestionadas con la API nativa `fetch`.