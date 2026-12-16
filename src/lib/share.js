// Compartir una canción (menú nativo o copiar enlace).

import { useProgress } from '../store/useProgress.js';

export async function shareSong(song, stars = 0) {
  const url = `${location.origin}/?song=${song.id}`;
  const text = `🎶 I just learned «${song.title}» in Spanish on Musiccando${stars ? ` with ${'⭐'.repeat(stars)}` : ''}! Learn it too:`;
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
      return 'Shared! 🎉';
    } else {
      await navigator.clipboard.writeText(`${text} ${url}`);
      return 'Link copied — paste it anywhere 📋';
    }
  } catch {
    return 'Added to your shared songs';
  }
}
