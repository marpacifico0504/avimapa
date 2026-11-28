import type { MediaAsset } from "@/types/media";

export type TimelineMoment = {
  id: string;
  period: string;
  title: string;
  description: string;
  category: string;
  isDraft: boolean;
  media: {
    label: string;
    location: string;
    width: number;
    height: number;
    asset?: MediaAsset;
  };
};

// Añade momentos confirmados aquí, en orden cronológico.
export const timeline: TimelineMoment[] = [
  {
    id: "primeros-anos",
    period: "Fecha por completar",
    title: "Primeros años de la comunidad",
    description:
      "Reemplaza este texto con el relato confirmado sobre el origen de Avimapa y las personas que lo hicieron posible.",
    category: "Orígenes",
    isDraft: true,
    media: {
      label: "Fotografía de los primeros años",
      location: "public/media/historia/primeros-anos.jpg",
      width: 1200,
      height: 900,
    },
  },
  {
    id: "organizacion",
    period: "Fecha por completar",
    title: "Organización y crecimiento",
    description:
      "Documenta aquí un hito de organización o crecimiento, con fechas y nombres revisados por la comunidad.",
    category: "Comunidad",
    isDraft: true,
    media: {
      label: "Registro de una actividad comunitaria",
      location: "public/media/historia/organizacion.jpg",
      width: 1200,
      height: 900,
    },
  },
];
