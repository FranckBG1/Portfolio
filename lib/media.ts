/* Médias Cloudinary : on demande une version redimensionnée et compressée
   au lieu de l'original, ce qui allège beaucoup la page. */
export type MediaItem = { kind: "photo" | "video"; src: string };

const isCloudinary = (src: string) => src.includes("res.cloudinary.com");

export const cloudinaryLoader = ({ src, width }: { src: string; width: number }) =>
  src.replace("/image/upload/", `/image/upload/f_auto,q_auto,c_limit,w_${width}/`);

export const loaderFor = (src: string) =>
  isCloudinary(src) && src.includes("/image/upload/") ? cloudinaryLoader : undefined;

/* Seconde de la vidéo utilisée comme vignette (5 s par défaut) */
const POSTER_AT: Record<string, number> = {
  "20-zenflow-pitch-demo_37o5sj66_gegrz6": 180,
  "demo-groupe2__bhmfbb": 60,
};

export function videoPoster(src: string, width = 900): string | undefined {
  if (!isCloudinary(src)) return undefined;
  const name = src.split("/").pop()!.replace(/\.\w+$/, "");
  return src
    .replace("/video/upload/", `/video/upload/so_${POSTER_AT[name] ?? 5},w_${width},c_limit,q_auto,f_jpg/`)
    .replace(/\.\w+$/, ".jpg");
}

export const toMedia = (photos: string[] = [], videos: string[] = []): MediaItem[] => [
  ...photos.map((src) => ({ kind: "photo" as const, src })),
  ...videos.map((src) => ({ kind: "video" as const, src })),
];
