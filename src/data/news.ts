import type { MediaAsset } from "@/types/media";

export type NewsItem = {
  id: string;
  category: string;
  date: string;
  title: string;
  summary: string;
  isDraft: boolean;
  media: {
    label: string;
    location: string;
    width: number;
    height: number;
    asset?: MediaAsset;
  };
};

// Reemplaza o amplía estos avisos desde la página de inicio.
export const news: NewsItem[] = [
  {
    id: "comunicado-2026",
    category: "Comunicado",
    date: "28/11/2026",
    title: "¡CONTINÚAN LOS TRABAJOS EN AVIMAPA!",
    summary:
      "Los trabajos de pistas y veredas continúan avanzando en otras de las vías de nuestro asentamiento humano AVIMAPA.",
    isDraft: false,
    media: {
      label: "Imagen del comunicado sobre los trabajos de pistas y veredas",
      location: "public/media/comunidad/comunicado.jpg",
      width: 1200,
      height: 675,
      asset: {
        kind: "image",
        src: "/media/comunidad/comunicado.jpg",
        alt: "Comunicado sobre los trabajos de pistas y veredas",
      },
    },
  },
  {
    id: "noticias-2026",
    category: "Actualidad",
    date: "28/11/2026",
    title: "Noticias de Avimapa",
    summary:
      "Resume una novedad confirmada e incluye cuándo ocurrió y a quién contactar para más información.",
    isDraft: true,
    media: {
      label: "Fotografía de la noticia",
      location: "public/media/comunidad/noticia.jpg",
      width: 1200,
      height: 675,
    },
  },
  {
    id: "agenda-2026",
    category: "Agenda",
    date: "28/11/2026",
    title: "Próximas actividades",
    summary:
      "Añade actividades próximas con fecha, horario y lugar confirmados.",
    isDraft: true,
    media: {
      label: "Imagen de la actividad",
      location: "public/media/comunidad/actividad.jpg",
      width: 1200,
      height: 675,
    },
  },
  // {
  //   id: "comunicado",
  //   category: "Comunicado",
  //   date: "Plantilla editable",
  //   title: "Avisos para la comunidad",
  //   summary:
  //     "Publica aquí comunicados oficiales, fechas importantes o información útil para las vecinas y vecinos.",
  //   isDraft: true,
  //   media: {
  //     label: "Imagen del comunicado o actividad",
  //     location: "public/media/comunidad/comunicado.jpg",
  //     width: 1200,
  //     height: 675,
  //   },
  // },
  // {
  //   id: "noticias",
  //   category: "Actualidad",
  //   date: "Plantilla editable",
  //   title: "Noticias de Avimapa",
  //   summary:
  //     "Resume una novedad confirmada e incluye cuándo ocurrió y a quién contactar para más información.",
  //   isDraft: true,
  //   media: {
  //     label: "Fotografía de la noticia",
  //     location: "public/media/comunidad/noticia.jpg",
  //     width: 1200,
  //     height: 675,
  //   },
  // },
  // {
  //   id: "agenda",
  //   category: "Agenda",
  //   date: "Plantilla editable",
  //   title: "Próximas actividades",
  //   summary:
  //     "Añade actividades próximas con fecha, horario y lugar confirmados.",
  //   isDraft: true,
  //   media: {
  //     label: "Imagen de la actividad",
  //     location: "public/media/comunidad/actividad.jpg",
  //     width: 1200,
  //     height: 675,
  //   },
  // },
];
