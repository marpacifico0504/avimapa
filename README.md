# Avimapa

Sitio comunitario estático, construido con Next.js y TypeScript. Su diseño usa la paleta AVIMAPA: azul marino `#123B70`, azul océano `#0789CF`, naranja `#FF9417`, dorado arena `#E9AD59` y blanco `#FFFFFF`.

Las páginas se compilan a HTML estático para publicar en GitHub Pages sin servidor ni base de datos. El contenido se mantiene en archivos TypeScript; no es un CMS visual, así que las actualizaciones se hacen en el código y se publican con Git.

## Secciones

| Ruta | Contenido editable |
| --- | --- |
| `/` | Noticias, avisos y comunicados |
| `/asentamiento/` | Espacios y servicios: colegio, parque, comisaría y otros |
| `/historia/` | Línea de tiempo de la historia comunitaria |
| `/obras/` | Seguimiento detallado de obras e iniciativas |
| `/contacto/` | Redes sociales y canales oficiales |

## Desarrollo local

Requiere Node.js 22 LTS o superior y npm.

```bash
npm ci
npm run dev
```

Abre `http://localhost:3000`. Antes de publicar, ejecuta:

```bash
npm run check
npm run build
```

El sitio exportado queda en `out/`.

## Publicar en GitHub Pages

1. Sube el proyecto a un repositorio de GitHub.
2. En **Settings → Pages**, selecciona **GitHub Actions** como fuente.
3. Usa la rama `main`. El flujo `.github/workflows/deploy.yml` compila y publica cada cambio.

`next.config.ts` genera HTML estático y `NEXT_PUBLIC_BASE_PATH` ajusta los enlaces al nombre del repositorio. Si se usa un dominio personalizado en la raíz o un repositorio `usuario.github.io`, deja esa variable vacía en el flujo.

## Dónde editar el contenido

- `src/data/pages.ts`: títulos e introducciones de cada página.
- En el mismo archivo, cambia `pageAvailability` a `true` o `false` para mostrar u ocultar páginas. “Obras y progreso” está desactivada inicialmente; sus datos permanecen guardados.
- `src/data/news.ts`: noticias, avisos y comunicados de la página principal.
- `src/data/site.ts`: descripción general y ubicación de Avimapa.
- `src/data/places.ts`: espacios, servicios y características del asentamiento.
- `src/data/timeline.ts`: hitos históricos, del más reciente al más antiguo.
- `src/data/projects.ts`: estado, etapas, avances y próximos pasos de las obras.
- `src/data/contacts.ts`: redes, correo, teléfono y dirección.
- `public/media/`: imágenes y videos; las rutas, tamaños y reemplazo de marcos están en `docs/mantenimiento.md`.
- `src/app/globals.css`: colores y estilos visuales.

Los registros de ejemplo están marcados como borradores y las imágenes reales no están incluidas. Confirma la información con la comunidad antes de publicarla. En particular, agrega en `src/data/contacts.ts` solo URLs de redes oficiales ya verificadas.

## Privacidad

Obtén autorización antes de publicar fotografías, grabaciones, nombres o datos personales. No incluyas información sensible en el repositorio.
