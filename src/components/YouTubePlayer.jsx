import { useState } from 'react';
import { ExternalLink as ExternalLinkIcon, Play as PlayIcon } from 'lucide-react';
import { isNativeApp, openExternal } from '../lib/native.js';
import { useT } from '../lib/i18n.js';

export function YouTubePlayer({ id, title }) {
  const t = useT();
  const [playing, setPlaying] = useState(false);
  // YouTube no permite vídeos incrustados dentro de una app iOS (error 153):
  // en el iPhone el vídeo se abre en una hoja de Safari dentro de la app.
  const play = () =>
    isNativeApp ? openExternal(`https://www.youtube.com/watch?v=${id}`) : setPlaying(true);
  return (
    <div className="overflow-hidden rounded-3xl bg-black shadow-lg">
      <div className="relative aspect-video">
        {playing ? (
          <iframe
            className="absolute inset-0 size-full"
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1`}
            title={title}
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <button onClick={play} className="group absolute inset-0" aria-label={t('video.play', { title })}>
            <img
              src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
              alt=""
              className="size-full object-cover opacity-80 transition group-hover:opacity-100"
            />
            <span className="absolute inset-0 grid place-items-center">
              <span className="grid size-16 place-items-center rounded-full bg-brand text-white shadow-xl transition group-hover:scale-110">
                <PlayIcon className="size-7 translate-x-0.5 fill-white" />
              </span>
            </span>
          </button>
        )}
      </div>
      <a
        href={`https://www.youtube.com/watch?v=${id}`}
        target="_blank"
        rel="noreferrer"
        className="flex items-center justify-center gap-1.5 bg-[#151515] py-2 text-xs font-semibold text-white/70 hover:text-white"
      >
        {t('video.open')}
        <ExternalLinkIcon className="size-3" />
      </a>
    </div>
  );
}
