import type { MediaAsset } from "@/types/media";

export type CommunityPlace = {
  id: string;
  name: string;
  category: string;
  description: string;
  features: string[];
  isDraft: boolean;
  media: {
    label: string;
    location: string;
    width: number;
    height: number;
    asset?: MediaAsset;
  };
};

// Los espacios mencionados por la comunidad quedan listos para completar sus datos.
export const places: CommunityPlace[] = [
  {
    id: "colegio",
    name: "Colegio",
    category: "Educación",
    description:
      "Completa el nombre oficial, niveles educativos y características del servicio.",
    features: ["Nombre por confirmar", "Información por completar"],
    isDraft: true,
    media: {
      label: "Fotografía del colegio",
      location: "public/media/comunidad/colegio.jpg",
      width: 1200,
      height: 800,
    },
  },
  {
    id: "parque",
    name: "Parque",
    category: "Espacio público",
    description:
      "Describe las áreas, actividades y elementos que caracterizan este espacio.",
    features: ["Ubicación por confirmar", "Características por completar"],
    isDraft: true,
    media: {
      label: "Fotografía del parque",
      location: "public/media/comunidad/parque.jpg",
      width: 1200,
      height: 800,
    },
  },
  {
    id: "comisaria",
    name: "Comisaría",
    category: "Seguridad",
    description:
      "Añade el nombre, ubicación y canales públicos de atención confirmados.",
    features: ["Datos de atención por confirmar", "Ubicación por completar"],
    isDraft: true,
    media: {
      label: "Fotografía exterior de la comisaría",
      location: "public/media/comunidad/comisaria.jpg",
      width: 1200,
      height: 800,
    },
  },
];
