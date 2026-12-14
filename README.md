# Eric Plaza Seguros · Cotizá tu seguro

Web y app instalable (PWA) para que los clientes de Eric Plaza, Productor Asesor de Seguros (Mat. N° 109053), pidan cotizaciones. Cada producto tiene un formulario en pasos que arma el pedido y lo envía por WhatsApp; el sitio no guarda datos (solo `sessionStorage` del navegador, para no perder lo cargado al volver atrás).

## Desarrollo

```bash
npm install
npm run dev       # http://localhost:5173/eric-plaza-seguros/
npm run build     # genera dist/
npm run preview   # sirve dist/ en http://localhost:4173/eric-plaza-seguros/
```

React + Vite + React Router (HashRouter: las rutas son `…/#/cotizar/auto`), TypeScript, CSS Modules y `vite-plugin-pwa`.

## Dónde cambiar cada cosa

| Qué | Archivo |
|---|---|
| Productos, pasos y campos de cada formulario | `src/data/products.ts` |
| Teléfono, matrícula, slogan, compañías | `src/data/business.ts` |
| Marcas, modelos y versiones de autos y motos | `src/data/vehicles.json` (consultas en `src/lib/vehicles.ts`, reemplazable por una API) |
| Provincias y localidades de Tucumán | `src/data/locations.ts` |
| Texto del mensaje de WhatsApp | `src/lib/message.ts` |
| Colores y estilos base | `src/styles/global.css` |

Para agregar un ramo, sumá una entrada a `PRODUCTS` en `src/data/products.ts`: la grilla, la ruta `/cotizar/<id>`, el stepper, la validación, el resumen y el mensaje se arman solos.

## Publicación

Cada push a `main` corre `.github/workflows/deploy.yml`, que hace el build y lo publica en GitHub Pages. En **Settings → Pages → Build and deployment → Source** tiene que estar elegido **GitHub Actions**.
