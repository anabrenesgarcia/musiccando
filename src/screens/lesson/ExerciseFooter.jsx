import { useMemo } from 'react';
import {
  Check as CheckIcon,
  CircleX as CircleXIcon,
  RotateCcw as RotateCcwIcon,
} from 'lucide-react';
import { correctAnswerText, exerciseHint } from '../../lib/exercises.js';
import { useT } from '../../lib/i18n.js';
import { pickRandom } from '../../lib/text.js';

// verdict: null (sin corregir), 'right', 'retry' (pista y otro intento), 'later' (vuelve más
// adelante, sin enseñar la respuesta) o 'wrong' (se enseña la respuesta).
export const FOOTER_COLORS = {
  right: 'bg-green-100',
  retry: 'bg-sun/25',
  later: 'bg-red-100',
  wrong: 'bg-red-100',
};

// Intentos fallidos en los ejercicios de escribir antes de ofrecer la respuesta.
const TRIES_BEFORE_ANSWER = 5;

export function ExerciseFooter({
  ex,
  answer,
  verdict,
  onCheck,
  onRetry,
  onNext,
  buildRetry,
  onFillGaps,
  onShowAnswer,
  practice = false,
}) {
  const t = useT();
  const praise = useMemo(
    () => pickRandom(['¡Excelente!', '¡Muy bien!', '¡Genial!', '¡Perfecto!']),
    [verdict],
  );
  if (verdict === null) {
    if (ex.kind === 'pairs') {
      return (
        <button className="btn-off" disabled>
          {t('lesson.pairs')}
        </button>
      );
    }
    return (
      <>
        {buildRetry && (
          <div className="mb-3 flex items-center justify-between gap-3" role="status">
            <div>
              <p className="font-display text-lg font-bold text-coral">
                {buildRetry.reviewing ? t('retry.notYet') : t('retry.fill')}
              </p>
              <p className="text-sm text-ink-soft">
                {buildRetry.reviewing ? t('retry.reviewInfo') : t('retry.fillInfo')}
              </p>
            </div>
            {buildRetry.tries >= TRIES_BEFORE_ANSWER && (
              <button
                className="shrink-0 text-sm font-semibold text-ink-soft underline"
                onClick={onShowAnswer}
              >
                {t('retry.answer')}
              </button>
            )}
          </div>
        )}
        {buildRetry?.reviewing ? (
          <button className="btn-brand" onClick={onFillGaps}>
            {t('retry.again')}
          </button>
        ) : (
          <button
            className={answer === null ? 'btn-off' : 'btn-ok'}
            disabled={answer === null}
            onClick={onCheck}
          >
            {t('common.check')}
          </button>
        )}
      </>
    );
  }
  const explain = ex.explain ?? ex.q?.explain;
  return (
    <>
      <div className="mb-3 flex items-start gap-3" role="status">
        {verdict === 'right' && (
          <CheckIcon className="size-8 shrink-0 rounded-full bg-ok p-1 text-white" />
        )}
        {verdict === 'retry' && (
          <RotateCcwIcon className="size-8 shrink-0 rounded-full bg-sun p-1.5 text-ink" />
        )}
        {(verdict === 'wrong' || verdict === 'later') && (
          <CircleXIcon className="size-8 shrink-0 fill-bad text-white" />
        )}
        {verdict === 'retry' ? (
          <div>
            <p className="font-display text-xl font-bold">{t('lesson.almost')}</p>
            <p className="mt-0.5 text-[15px]">{exerciseHint(ex, t)}</p>
          </div>
        ) : verdict === 'later' ? (
          <div>
            <p className="font-display text-xl font-bold text-bad">{t('lesson.later')}</p>
            <p className="mt-0.5 text-[15px] text-red-700">{t('lesson.laterInfo')}</p>
          </div>
        ) : (
          <div>
            <p
              className={`font-display text-xl font-bold ${verdict === 'right' ? 'text-ok-dark' : 'text-bad'}`}
            >
              {verdict === 'right' ? praise : t('lesson.answer')}
            </p>
            {verdict === 'wrong' && (
              <p className="font-medium whitespace-pre-line text-red-700">
                {correctAnswerText(ex)}
              </p>
            )}
            {explain && (
              <p
                className={`mt-0.5 text-sm ${verdict === 'right' ? 'text-green-800' : 'text-red-700'}`}
              >
                {explain}
              </p>
            )}
          </div>
        )}
        {!practice && (verdict === 'wrong' || verdict === 'later') && (
          <span className="ml-auto shrink-0 font-display text-lg font-bold text-bad">−1 ❤️</span>
        )}
      </div>
      {verdict === 'retry' ? (
        <button className="btn-brand" onClick={onRetry}>
          {t('lesson.retry')}
        </button>
      ) : (
        <button className={verdict === 'right' ? 'btn-ok' : 'btn-brand'} onClick={onNext}>
          {t('common.continue')}
        </button>
      )}
    </>
  );
}
