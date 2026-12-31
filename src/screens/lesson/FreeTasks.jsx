import { useEffect, useRef, useState } from 'react';
import { Copy as CopyIcon, Mic as MicIcon, Square as SquareIcon } from 'lucide-react';
import { useT, useTr } from '../../lib/i18n.js';
import { canRecord, startRecording } from '../../lib/recorder.js';
import { useProgress } from '../../store/useProgress.js';
import { useUI } from '../../store/useUI.js';

// Tareas abiertas de después de escuchar: escribir y hablar. No puntúan.

export function WriteTask({ songId, task }) {
  const t = useT();
  const tr = useTr();
  const notify = useUI((s) => s.notify);
  const text = useProgress((s) => s.writings[songId] ?? '');
  const saveWriting = useProgress((s) => s.saveWriting);
  const inputRef = useRef(null);
  const addStarter = (starter) => {
    const before = text && !/\s$/.test(text) ? `${text} ` : text;
    saveWriting(songId, before + starter.replace(/…$/, ' '));
    inputRef.current?.focus();
  };
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text.trim());
      notify(t('write.copied'));
    } catch {
      inputRef.current?.select();
      notify(t('write.select'));
    }
  };
  return (
    <>
      <h2 className="text-[24px] leading-tight font-semibold">✍️ {t('write.title')}</h2>
      <p className="mt-1.5 text-[17px] text-ink-soft">{tr(task.task)}</p>
      <Starters items={task.starters} onPick={addStarter} />
      <textarea
        ref={inputRef}
        lang="es"
        value={text}
        onChange={(event) => saveWriting(songId, event.target.value)}
        rows={6}
        aria-label={tr(task.task)}
        placeholder={t('write.placeholder')}
        className="mt-4 w-full resize-none rounded-2xl border-2 border-black/10 bg-white px-4 py-3 text-[17px] leading-relaxed outline-none focus:border-sky-400"
      />
      <button
        className={text.trim() ? 'btn-ghost mt-3' : 'btn-off mt-3'}
        disabled={!text.trim()}
        onClick={copy}
      >
        <CopyIcon className="size-5" /> {t('write.copy')}
      </button>
      <p className="mt-3 text-center text-sm text-ink-soft">{t('write.saved')}</p>
    </>
  );
}

export function SpeakTask({ task }) {
  const t = useT();
  const tr = useTr();
  const [status, setStatus] = useState('idle');
  const [url, setUrl] = useState(null);
  const recording = useRef(null);
  const mounted = useRef(true);
  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      recording.current?.stop();
    };
  }, []);
  useEffect(() => () => url && URL.revokeObjectURL(url), [url]);
  const record = async () => {
    setStatus('starting');
    try {
      const current = await startRecording();
      if (!mounted.current) return current.stop();
      recording.current = current;
      setUrl(null);
      setStatus('recording');
      const audio = await current.audio;
      if (!mounted.current) return;
      setUrl(URL.createObjectURL(audio));
      setStatus('idle');
    } catch {
      if (mounted.current) setStatus('blocked');
    }
  };
  const isRecording = status === 'recording';
  return (
    <>
      <h2 className="text-[24px] leading-tight font-semibold">🗣️ {t('speak.title')}</h2>
      <p className="mt-1.5 text-[17px] text-ink-soft">{tr(task.task)}</p>
      <Starters items={task.starters} />
      <div className="mt-8 flex flex-col items-center gap-4 text-center">
        {canRecord() && status !== 'blocked' ? (
          <>
            <button
              onClick={() => (isRecording ? recording.current.stop() : record())}
              disabled={status === 'starting'}
              aria-label={t(isRecording ? 'karaoke.stop' : 'speak.record')}
              className={`grid size-24 place-items-center rounded-full text-white shadow-xl transition ${isRecording ? 'animate-pulse bg-bad' : 'bg-brand'}`}
            >
              {isRecording ? (
                <SquareIcon className="size-9 fill-white" />
              ) : (
                <MicIcon className="size-11" />
              )}
            </button>
            <p className="font-semibold">
              {t(isRecording ? 'speak.recording' : url ? 'speak.again' : 'speak.record')}
            </p>
            {url && <audio controls src={url} className="w-full" />}
            <p className="text-sm text-ink-soft">{t('speak.private')}</p>
          </>
        ) : (
          <p className="rounded-2xl bg-white p-4 text-[16px]">{t('speak.noMic')}</p>
        )}
      </div>
    </>
  );
}

function Starters({ items, onPick }) {
  const style = 'rounded-full bg-blush px-3.5 py-2 text-[15px] font-semibold text-brand';
  return (
    <div className="mt-4 flex flex-wrap gap-2">
      {items.map((item) =>
        onPick ? (
          <button key={item} className={style} onClick={() => onPick(item)}>
            {item}
          </button>
        ) : (
          <span key={item} className={style}>
            {item}
          </span>
        ),
      )}
    </div>
  );
}
