import type { MediaAsset } from "@/types/media";

export type TimelineMoment = {
  id: string;
  period: string;
  title: string;
  description: string;
  category: string;
  media: {
    label: string;
    location: string;
    width: number;
    height: number;
    asset?: MediaAsset;
  };
};

// Reemplaza estos textos de referencia por relatos y fechas confirmados por la comunidad.
export const timeline: TimelineMoment[] = [
  {
    id: "origen",
    period: "Fecha por confirmar",
    title: "El origen de nuestra historia",
    description:
      "Cuenta cómo nació Avimapa: las personas, necesidades y acuerdos que dieron inicio a la comunidad.",
    category: "Memoria",
    media: {
      label: "Fotografía de los primeros años",
      location: "public/media/historia/origen.jpg",
      width: 1600,
      height: 1200,
    },
  },
  {
    id: "organizacion",
    period: "Fecha por confirmar",
    title: "Organización y vida comunitaria",
    description:
      "Añade aquí un hito de organización, participación o encuentro que la comunidad quiera preservar.",
    category: "Comunidad",
    media: {
      label: "Registro de una reunión o actividad",
      location: "public/media/historia/organizacion.jpg",
      width: 1600,
      height: 1200,
    },
  },
  {
    id: "avances",
    period: "Fecha por confirmar",
    title: "Obras y nuevos avances",
    description:
      "Describe un avance importante, quiénes participaron y cómo contribuyó al bienestar común.",
    category: "Progreso",
    media: {
      label: "Fotografía del avance o proyecto",
      location: "public/media/historia/avances.jpg",
      width: 1600,
      height: 1200,
    },
  },
];
