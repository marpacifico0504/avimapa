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

// Añade momentos confirmados aquí, del más reciente al más antiguo.
export const timeline: TimelineMoment[] = [
  {
    id: "pistas-veredas-2026",
    period: "15/07/2026",
    title: "Primera piedra de las pistas y veredas",
    description:
      "Gracias al trabajo, la perseverancia y las gestiones impulsadas por la actual Junta Directiva del Asentamiento Humano Avimapa, hoy damos un importante paso hacia el desarrollo de nuestra comunidad: la colocación de la primera piedra de la esperada obra de pistas y veredas, en nuestro distrito de Ventanilla.",
    category: "Comunidad",
    isDraft: false,
    media: {
      label: "Registro de la colocación de la primera piedra",
      location: "public/media/historia/primera-piedra-pistas-veredas.jpeg",
      width: 1200,
      height: 900,
      asset: {
        kind: "image",
        src: "/media/historia/primera-piedra-pistas-veredas.jpeg",
        alt: "Colocación de la primera piedra de las pistas y veredas de Avimapa",
      },
    },
  },
  {
    id: "losa-cancha-2023",
    period: "19/05/2023",
    title: "Primera piedra de la losa de la cancha",
    description:
      "Este logro también refleja el esfuerzo, la perseverancia y el compromiso de la **Junta Vecinal de AVIMAPA**, que viene trabajando de manera organizada, realizando gestiones y tocando puertas ante las autoridades e instituciones correspondientes para impulsar proyectos y atender las principales necesidades de nuestra comunidad.",
    category: "Comunidad",
    isDraft: false,
    media: {
      label: "Registro de la colocación de la primera piedra",
      location: "public/media/historia/primer-piedra-losa.jpg",
      width: 1200,
      height: 900,
      asset: {
        kind: "image",
        src: "/media/historia/primer-piedra-losa.jpg",
        alt: "Colocación de la primera piedra de la losa de la cancha",
      },
    },
  },
  {
    id: "organizacion-crecimiento",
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
  {
    id: "origen-comunidad",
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
];
