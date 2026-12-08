const VIDEO_ID = /^[A-Za-z0-9_-]{11}$/;

/** Solo acepta enlaces de YouTube, así nunca se embebe ni se enlaza un dominio ajeno. */
export function getYouTubeId(value) {
  try {
    const url = new URL(value);
    const host = url.hostname.replace(/^(www\.|m\.)/, '');
    let id = null;
    if (host === 'youtu.be') id = url.pathname.slice(1);
    else if (host === 'youtube.com' || host === 'youtube-nocookie.com') {
      id = url.searchParams.get('v') ?? url.pathname.match(/^\/(?:embed|shorts)\/([^/]+)$/)?.[1];
    }
    return id && VIDEO_ID.test(id) ? id : null;
  } catch {
    return null;
  }
}

export const getWatchUrl = (id) => `https://www.youtube.com/watch?v=${id}`;
export const getThumbnailUrl = (id) => `https://img.youtube.com/vi/${id}/hqdefault.jpg`;
export const getEmbedUrl = (id) => `https://www.youtube-nocookie.com/embed/${id}`;
