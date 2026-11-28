import type { MediaAsset } from "@/types/media";

export type Project = {
  id: string;
  title: string;
  summary: string;
  status: string;
  period: string;
  stage: string;
  objective: string;
  actions: string;
  result: string;
  nextStep: string;
  isDraft: boolean;
  media: {
    label: string;
    location: string;
    width: number;
    height: number;
    asset?: MediaAsset;
  };
};

// Cada registro corresponde a una obra o avance y se muestra como ficha de seguimiento.
export const projects: Project[] = [
  {
    id: "obra-por-registrar",
    title: "Obra por registrar",
    summary:
      "Reemplaza esta ficha por una obra real y validada de Avimapa.",
    status: "Borrador",
    period: "Periodo por confirmar",
    stage: "Fase por completar",
    objective: "Describe qué necesidad atiende o qué busca mejorar.",
    actions: "Registra las actividades y quiénes participan.",
    result: "Añade resultados verificables o el avance actual.",
    nextStep: "Indica el siguiente paso y, si aplica, la fecha estimada.",
    isDraft: true,
    media: {
      label: "Fotografía de la obra o el avance",
      location: "public/media/obras/obra-por-registrar.jpg",
      width: 1500,
      height: 1000,
    },
  },
  {
    id: "proyecto-por-registrar",
    title: "Proyecto comunitario por registrar",
    summary:
      "Añade otra iniciativa cuando haya información revisada para compartir.",
    status: "Borrador",
    period: "Periodo por confirmar",
    stage: "Fase por completar",
    objective: "Resume el propósito del proyecto.",
    actions: "Describe las tareas realizadas o planificadas.",
    result: "Incluye logros, datos o dificultades documentadas.",
    nextStep: "Explica qué sigue para completar o mantener el proyecto.",
    isDraft: true,
    media: {
      label: "Imagen del proyecto comunitario",
      location: "public/media/obras/proyecto-por-registrar.jpg",
      width: 1500,
      height: 1000,
    },
  },
];
