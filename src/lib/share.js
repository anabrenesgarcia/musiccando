// Compartir una canción (menú nativo o copiar enlace).

import { useProgress } from '../store/useProgress.js';
import { t } from './i18n.js';

export async function shareSong(song, stars = 0) {
  const url = `${location.origin}/?song=${song.id}`;
  const text = t('share.text', {
    song: song.title,
    stars: stars ? t('share.stars', { stars: '⭐'.repeat(stars) }) : '',
  });
  useProgress.getState().share({
    songId: song.id,
    text,
    at: Date.now(),
  });
  try {
    if (navigator.share) {
      await navigator.share({
        title: song.title,
        text,
        url,
      });
      return t('share.done');
    } else {
      await navigator.clipboard.writeText(`${text} ${url}`);
      return t('share.copied');
    }
  } catch {
    return t('share.added');
  }
}
