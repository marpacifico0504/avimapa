# Guía de mantenimiento de Avimapa

El contenido del sitio se edita por sección en `src/data/`. No se necesita modificar componentes para añadir noticias, espacios, hitos históricos u obras. Los cambios se hacen localmente y se publican al integrar el commit en `main`.

> Esta es una web estática, no un editor visual. Para cambiar el contenido se necesita acceso al repositorio y editar los archivos con VS Code u otro editor.

## Página principal: noticias y comunicados

1. Abre `src/data/news.ts`.
2. Añade o actualiza elementos de `news` con un `id` único, `category`, `date`, `title` y `summary`.
3. Los ejemplos tienen `isDraft: true`; cuando el contenido esté verificado, cambia a `false`.
4. Completa `media` con la etiqueta, ruta y dimensiones. Para dejar el marco de referencia, no agregues `asset`.
5. Si el aviso deja de ser vigente, retíralo de la lista o archívalo en el historial que acuerde la comunidad.

Los avisos deberían incluir fechas completas, lugar y a quién contactar cuando corresponda.

## Página del asentamiento

Edita `src/data/places.ts`. Cada ficha incluye nombre, categoría, descripción, características, estado editorial y medio. Hay plantillas para colegio, parque y comisaría; completa sus nombres oficiales, ubicación y datos públicos confirmados. Copia una ficha para añadir otro espacio.

El texto general y la ubicación se editan en `src/data/site.ts`.

## Página de historia

Edita `src/data/timeline.ts` y añade hitos a `timeline`. Cada `id` debe ser único. Mantén los momentos del más reciente al más antiguo y escribe `period`, título, descripción y categoría. Marca `isDraft: false` solo después de validar los datos con la comunidad. Una fecha desconocida debe indicarse como pendiente, no estimarse.

## Página de obras y progreso

Edita `src/data/projects.ts`. Cada ficha registra:

- `period`, `status` y `stage`: cuándo ocurre y en qué fase está.
- `objective`: qué necesidad atiende.
- `actions`: trabajos o actividades realizados.
- `result`: resultado o avance verificable.
- `nextStep`: lo que sigue.

Actualiza el estado y las fechas con información comprobada. Duplica un objeto existente para agregar una obra; no reutilices un `id`.

## Redes y contacto

Edita `src/data/contacts.ts`. La lista inicial contiene plataformas de demostración; sus enlaces abren la página general de cada servicio, no un perfil de Avimapa. Antes de publicar, reemplaza cada `url` y `handle` por el perfil oficial confirmado. Añade o elimina canales según los que utilice la comunidad. La página abre los enlaces en una pestaña nueva. No agregues perfiles personales ni inventes direcciones.

Los campos `email`, `phone` y `address` se muestran solo si tienen datos. El formulario o los enlaces sociales no se pueden completar hasta contar con los canales oficiales de Avimapa.

## Fotografías y videos

Guarda los medios en `public/media/`, organizados por tema:

```text
public/media/
├── comunidad/
├── historia/
├── identidad/
└── obras/
```

Cada marco indica el medio esperado, la ubicación de archivo y su tamaño recomendado. Para reemplazar el marco, guarda la imagen y agrega `asset` en `media`:

```ts
media: {
  label: "Fotografía del parque",
  location: "public/media/comunidad/parque.webp",
  width: 1200,
  height: 800,
  asset: {
    kind: "image",
    src: "/media/comunidad/parque.webp",
    alt: "Descripción concreta de lo que aparece en la fotografía",
  },
}
```

Para un video, usa `kind: "video"`, `src` y un `title` descriptivo; puedes añadir `poster` con una imagen de portada. Comprímelo para web o considera un servicio de video si es muy grande. Usa texto alternativo claro y confirma permisos de publicación.

### Tamaños sugeridos

| Uso | Proporción | Tamaño recomendado |
| --- | --- | --- |
| Portada y comunicados | 16:9 | 1600 × 900 px |
| Colegio, parque y lugares | 3:2 | 1200 × 800 px |
| Historia | 4:3 | 1200 × 900 px |
| Obras y progreso | 3:2 | 1500 × 1000 px |
| Videos | 16:9 | 1920 × 1080 px |

## Diseño y nuevas páginas

### Activar o desactivar páginas

Edita `pageAvailability` en `src/data/pages.ts`. Cambia el valor de la sección correspondiente a `false` para quitarla de la navegación y mostrar una página no encontrada si se visita su ruta directamente. Para recuperarla, vuelve a cambiarlo a `true`; el contenido y sus datos se conservan.

La página de inicio siempre está activa. “Obras y progreso” está desactivada inicialmente.

La paleta se define como variables CSS al inicio de `src/app/globals.css`. Conserva estos valores oficiales:

- Azul marino: `#123B70`.
- Azul océano: `#0789CF`.
- Naranja atardecer: `#FF9417`.
- Dorado arena: `#E9AD59`.
- Blanco: `#FFFFFF`.

Para añadir una ruta, crea `src/app/nombre/page.tsx`, define metadatos y enlázala desde `src/components/site-chrome.tsx`. Guarda textos editables en `src/data/pages.ts` y presenta contenido con componentes reutilizables de `src/components/`.

La exportación estática no admite funcionalidades que requieran servidor, como API Routes o autenticación. Si se incorpora alguna, habrá que elegir y presupuestar un servicio backend.

## Validar y publicar

1. Ejecuta `npm run dev` y revisa la página en desktop y móvil.
2. Ejecuta `npm run check` y `npm run build`.
3. Revisa los cambios, permisos de medios y exactitud de los datos.
4. Integra los cambios en `main`; GitHub Actions publicará el sitio.

Si una compilación falla, consulta el registro de **Actions** en GitHub.
