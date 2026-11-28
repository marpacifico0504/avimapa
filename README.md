# Avimapa

Sitio comunitario estático construido con Next.js y TypeScript. Reúne la historia, las obras y los avances de Avimapa; los textos y medios actuales son referencias editables, no datos históricos confirmados.

## Requisitos

- Node.js 22 LTS o superior.
- npm.

## Desarrollo local

```bash
npm ci
npm run dev
```

Abre `http://localhost:3000`. Antes de publicar, ejecuta:

```bash
npm run check
npm run build
```

El sitio exportado queda en `out/`. No necesita servidor, base de datos ni servicios de pago para publicarse como sitio estático.

## Publicar en GitHub Pages

1. Sube este proyecto a un repositorio de GitHub.
2. En el repositorio, abre **Settings → Pages** y selecciona **GitHub Actions** como fuente.
3. Usa la rama `main`. El flujo `.github/workflows/deploy.yml` compila y publica el sitio en cada cambio.
4. La primera publicación puede tardar unos minutos; GitHub mostrará la URL en la misma sección de Pages.

La configuración genera HTML estático (`output: "export"` en `next.config.ts`) y ajusta automáticamente la ruta base al nombre del repositorio para GitHub Pages. Si el repositorio se llama `usuario.github.io` o se usa un dominio personalizado en la raíz, cambia `NEXT_PUBLIC_BASE_PATH` en el flujo de publicación a una cadena vacía.

Este sitio no usa funciones que requieran un servidor Next.js (API Routes, Server Actions ni optimización remota de imágenes). Todo contenido nuevo debe poder generarse durante la compilación.

## Dónde mantener el contenido

- `src/data/site.ts`: nombre, presentación, ubicación y datos generales.
- `src/data/timeline.ts`: momentos ordenados del más antiguo al más reciente.
- `src/data/projects.ts`: obras, iniciativas, periodo y estado.
- `src/components/`: piezas visuales reutilizables; evita duplicar encabezado, tarjetas o marcos.
- `src/app/`: páginas. Añade una carpeta con `page.tsx` para una nueva ruta estática.
- `public/media/`: fotografías, ilustraciones y videos de la comunidad.
- `docs/mantenimiento.md`: guía paso a paso para actualizar la cronología, proyectos y medios.

Los textos iniciales de la cronología y de las obras son marcadores editoriales. Confirma los hechos, las fechas, nombres y estados con la comunidad antes de publicar.

## Agregar un momento a la historia

Edita `src/data/timeline.ts` y añade un objeto con un `id` único, periodo, título, descripción y referencias al medio. Conserva la lista en orden cronológico ascendente. El componente de línea de tiempo se encarga de presentarlo; no es necesario modificar la página.

## Licencia y privacidad

Antes de subir una fotografía, grabación, nombre o dato de contacto, confirma que existe autorización para su publicación. No incluyas información personal sensible en los archivos del repositorio.
