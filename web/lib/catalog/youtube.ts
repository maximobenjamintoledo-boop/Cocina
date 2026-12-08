const VIDEO_ID = /^[A-Za-z0-9_-]{11}$/;

/**
 * Extrae el ID de un video de YouTube (watch?v=, youtu.be/, embed/, shorts/ o el ID solo).
 * Devuelve null para cualquier otra cosa, así nunca se enlaza a un dominio ajeno.
 */
export function getYouTubeId(urlOrId: string): string | null {
  const value = urlOrId.trim();
  if (VIDEO_ID.test(value)) return value;
  try {
    const url = new URL(value);
    const host = url.hostname.replace(/^www\.|^m\./, "");
    if (host === "youtu.be") {
      const id = url.pathname.slice(1);
      return VIDEO_ID.test(id) ? id : null;
    }
    if (host !== "youtube.com" && host !== "youtube-nocookie.com") return null;
    const fromQuery = url.searchParams.get("v");
    if (fromQuery && VIDEO_ID.test(fromQuery)) return fromQuery;
    const fromPath = url.pathname.match(/^\/(?:embed|shorts)\/([A-Za-z0-9_-]{11})$/);
    return fromPath ? fromPath[1] : null;
  } catch {
    return null;
  }
}

export const getWatchUrl = (id: string) => `https://www.youtube.com/watch?v=${id}`;
export const getThumbnailUrl = (id: string) => `https://img.youtube.com/vi/${id}/hqdefault.jpg`;
