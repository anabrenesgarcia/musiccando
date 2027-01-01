import { ListenButtons } from '../../components/ListenButtons.jsx';
import { useT } from '../../lib/i18n.js';
import { sfx } from '../../lib/sounds.js';
import { BuildExercise } from './BuildExercise.jsx';
import { MarkExercise } from './MarkExercise.jsx';
import { OrderExercise } from './OrderExercise.jsx';
import { PairsExercise } from './PairsExercise.jsx';

function OptionButton({ text, selected, onClick, locked, spanish = false }) {
  return (
    <button
      disabled={locked}
      onClick={() => {
        sfx.tap();
        onClick();
      }}
      className={`chip w-full ${selected ? 'border-sky-400 bg-sky-50 text-sky-700' : ''} ${spanish ? 'font-display text-[17px]' : ''}`}
    >
      {text}
    </button>
  );
}

export function Exercise({ ex, value, setValue, locked, order, retry }) {
  const t = useT();
  return (
    <div className="flex flex-1 flex-col">
      {(ex.label || ex.labelKey || ex.kind !== 'question') && (
        <h2 className="text-[22px] leading-tight font-semibold">
          {ex.label ?? t(ex.labelKey ?? `exercise.${ex.kind}`)}
        </h2>
      )}
      <div className="mt-5 flex flex-1 flex-col">
        {ex.kind === 'meaning' && (
          <>
            <div className="mb-6 flex items-center gap-4">
              <ListenButtons text={ex.word} />
              <span className="rounded-2xl border-2 border-black/10 px-4 py-2 font-display text-3xl font-semibold">
                {ex.word}
              </span>
            </div>
            <div className="grid gap-3">
              {ex.options.map((option) => (
                <OptionButton
                  key={option}
                  text={option}
                  selected={value === option}
                  onClick={() => setValue(option)}
                  locked={locked}
                />
              ))}
            </div>
          </>
        )}
        {ex.kind === 'listen' && (
          <>
            <div className="mb-7 flex justify-center">
              <ListenButtons text={ex.line} big />
            </div>
            <div className="grid gap-3">
              {ex.options.map((option) => (
                <OptionButton
                  key={option}
                  text={option}
                  spanish
                  selected={value === option}
                  onClick={() => setValue(option)}
                  locked={locked}
                />
              ))}
            </div>
          </>
        )}
        {ex.kind === 'missing' && (
          <>
            <div className="mb-2 flex items-start gap-3">
              <ListenButtons text={ex.before + ex.answer + ex.after} />
              <p className="font-display text-xl leading-snug">
                {ex.before}
                <span
                  className={`mx-1 inline-block min-w-16 border-b-4 px-1 text-center ${value ? 'border-sky-400 text-sky-700' : 'border-black/20'}`}
                >
                  {value || ' '}
                </span>
                {ex.after}
              </p>
            </div>
            <p className="mb-6 text-[15px] text-ink-soft">“{ex.en}”</p>
            <div className="grid grid-cols-2 gap-3">
              {ex.options.map((option) => (
                <OptionButton
                  key={option}
                  text={option}
                  spanish
                  selected={value === option}
                  onClick={() => setValue(option)}
                  locked={locked}
                />
              ))}
            </div>
          </>
        )}
        {ex.kind === 'question' && (
          <>
            <p className="mb-6 font-display text-xl leading-snug">{ex.q.q}</p>
            <div className="grid gap-3">
              {order.map((d, f) => (
                <OptionButton
                  key={d}
                  text={ex.q.options[d]}
                  selected={value === f}
                  onClick={() => setValue(f)}
                  locked={locked}
                />
              ))}
            </div>
          </>
        )}
        {ex.kind === 'build' && (
          <BuildExercise ex={ex} setValue={setValue} locked={locked} retry={retry} />
        )}
        {ex.kind === 'order' && <OrderExercise ex={ex} setValue={setValue} locked={locked} />}
        {ex.kind === 'mark' && (
          <MarkExercise ex={ex} value={value} setValue={setValue} locked={locked} />
        )}
        {ex.kind === 'pairs' && <PairsExercise ex={ex} setValue={setValue} />}
      </div>
    </div>
  );
}
