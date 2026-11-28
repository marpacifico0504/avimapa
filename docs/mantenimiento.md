# Guía de mantenimiento de Avimapa

El sitio está pensado para crecer con cambios pequeños y revisables. La mayoría de las actualizaciones se hacen en los archivos de datos y en `public/media/`, sin tocar los componentes.

## Agregar un momento a la cronología

1. Abre `src/data/timeline.ts`.
2. Copia un elemento existente y cambia su `id` por un valor único, en minúsculas y separado por guiones.
3. Completa `period`, `title`, `description` y `category` usando información confirmada.
4. Actualiza los datos de `media`: texto que describa el medio, ruta futura del archivo y tamaño recomendado.
5. Coloca el momento en su posición cronológica, del más antiguo al más reciente.
6. Ejecuta `npm run check` y `npm run build`.

No escribas fechas o acontecimientos aproximados como si fueran hechos. Si una fecha no se conoce, indica claramente que está por confirmar.

## Actualizar obras y proyectos

Edita `src/data/projects.ts`. Cada proyecto tiene `id`, título, resumen, estado, periodo y especificaciones del medio. Mantén el estado comprensible (por ejemplo, propuesto, en curso o finalizado) y actualízalo cuando haya información validada.

## Añadir fotografías o videos

Guarda los archivos dentro de `public/media/`, organizados por tema:

```text
public/media/
├── comunidad/
├── identidad/
├── historia/
└── obras/
```

Las rutas para usar en el sitio empiezan en `/media/`, por ejemplo `/media/historia/origen.webp`. Añade el archivo a Git y cambia el marcador de posición en el objeto correspondiente:

```ts
media: {
  label: "Fotografía del primer encuentro comunitario",
  location: "public/media/historia/primer-encuentro.webp",
  width: 1600,
  height: 1200,
  asset: {
    kind: "image",
    src: "/media/historia/primer-encuentro.webp",
    alt: "Descripción concreta de lo que aparece en la fotografía",
  },
}
```

Para un video, usa `kind: "video"`, `src` y un `title` descriptivo; opcionalmente agrega `poster` con la ruta de una imagen de portada. Los videos locales deben estar optimizados para web. Archivos muy grandes encarecen las descargas y pueden superar límites de GitHub; comprímelos o usa un servicio de video y conserva aquí un enlace adecuado.

### Tamaños de referencia

| Uso | Proporción | Tamaño recomendado |
| --- | --- | --- |
| Portada principal | 16:9 | 1920 × 1080 px |
| Momentos de historia | 4:3 | 1600 × 1200 px |
| Obras y proyectos | 3:2 | 1500 × 1000 px |
| Retrato comunitario | 4:5 | 1200 × 1500 px |
| Videos | 16:9 | 1920 × 1080 px |

Usa JPG o WebP para fotografías y evita imágenes innecesariamente pesadas. Escribe texto alternativo útil para lectores de pantalla. Obtén autorización antes de publicar imágenes o videos con personas identificables.

## Agregar una página o componente

- Nueva página: crea `src/app/nombre/page.tsx`, añade sus metadatos y enlázala desde `src/components/site-chrome.tsx`.
- Componente reutilizable: créalo en `src/components/` y mantén los datos fuera del JSX, en `src/data/`.
- Recursos estáticos: conserva los archivos en `public/media/`; utiliza rutas `/media/...` en los datos.

La exportación estática no admite contenido que necesite ejecutarse en un servidor. Para incorporar formularios, autenticación, datos en tiempo real u otras funciones backend habría que elegir un servicio adicional y revisar el costo.

## Publicación y cambios seguros

1. Trabaja en una rama para cada grupo de cambios.
2. Revisa el resultado en local con `npm run dev`.
3. Ejecuta `npm run check` y `npm run build`.
4. Abre un pull request para que otra persona revise fechas, texto, permisos y medios.
5. Integra los cambios en `main`. GitHub Actions publicará el sitio automáticamente.

Si una compilación falla, revisa el registro de **Actions** en GitHub. No publiques cambios con datos personales sensibles o contenido histórico sin validar.
