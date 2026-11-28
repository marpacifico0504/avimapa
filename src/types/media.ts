export type MediaAsset =
  | { kind: "image"; src: string; alt: string }
  | { kind: "video"; src: string; title: string; poster?: string };
