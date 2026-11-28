import type { MediaAsset } from "@/types/media";

export type Project = {
  id: string;
  title: string;
  summary: string;
  status: string;
  period: string;
  media: {
    label: string;
    location: string;
    width: number;
    height: number;
    asset?: MediaAsset;
  };
};

// Sustituye las tarjetas de referencia por obras y proyectos verificados.
export const projects: Project[] = [
  {
    id: "espacios-comunes",
    title: "Espacios para encontrarnos",
    summary:
      "Describe una obra o iniciativa comunitaria, su propósito y el impacto que busca generar.",
    status: "Completar estado",
    period: "Periodo por confirmar",
    media: {
      label: "Imagen del espacio o de la obra",
      location: "public/media/obras/espacios-comunes.jpg",
      width: 1500,
      height: 1000,
    },
  },
  {
    id: "mejoras-comunitarias",
    title: "Mejoras para la comunidad",
    summary:
      "Añade los avances, las personas participantes y los próximos pasos de este proyecto.",
    status: "Completar estado",
    period: "Periodo por confirmar",
    media: {
      label: "Fotografía del proyecto en progreso",
      location: "public/media/obras/mejoras-comunitarias.jpg",
      width: 1500,
      height: 1000,
    },
  },
  {
    id: "proximo-proyecto",
    title: "Lo que viene",
    summary:
      "Presenta una prioridad o idea futura, indicando claramente si está propuesta o confirmada.",
    status: "Idea por validar",
    period: "Próximamente",
    media: {
      label: "Imagen de referencia del proyecto",
      location: "public/media/obras/proximo-proyecto.jpg",
      width: 1500,
      height: 1000,
    },
  },
];
