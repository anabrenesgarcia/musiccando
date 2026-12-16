import { useEffect, useState } from 'react';
import {
  BatteryFull as BatteryFullIcon,
  Signal as SignalIcon,
  Wifi as WifiIcon,
} from 'lucide-react';
import { clockTime } from '../lib/dates.js';
import { isNativeApp, setStatusBarDarkText } from '../lib/native.js';

// En la app nativa nunca se dibuja el marco de teléfono (por ejemplo, en un iPad).
const wideQuery = () => !isNativeApp && window.matchMedia('(min-width: 640px)').matches;

export function PhoneFrame({ children, darkStatus = false }) {
  const [isDesktop, setIsDesktop] = useState(wideQuery);
  const [time, setTime] = useState(() => clockTime());
  useEffect(() => setStatusBarDarkText(darkStatus), [darkStatus]);
  useEffect(() => {
    const f = window.matchMedia('(min-width: 640px)');
    const m = () => setIsDesktop(wideQuery());
    f.addEventListener('change', m);
    const y = setInterval(() => setTime(clockTime()), 30000);
    return () => {
      f.removeEventListener('change', m);
      clearInterval(y);
    };
  }, []);
  if (isDesktop) {
    return (
      <div className="flex min-h-full items-center justify-center p-6">
        <div className="relative h-[min(860px,calc(100vh-48px))] w-[calc(min(860px,calc(100vh-48px))*390/844)] shrink-0 rounded-[3.4rem] bg-[#111] p-[11px] shadow-[0_50px_100px_-30px_rgb(0_0_0/0.5),inset_0_0_0_2px_#333]">
          <span className="absolute top-32 -left-[3px] h-10 w-[3px] rounded-l bg-[#222]" />
          <span className="absolute top-48 -left-[3px] h-16 w-[3px] rounded-l bg-[#222]" />
          <span className="absolute top-40 -right-[3px] h-20 w-[3px] rounded-r bg-[#222]" />
          <div className="relative flex h-full w-full min-w-0 flex-col overflow-hidden rounded-[2.75rem] bg-cream">
            <div
              className={`pointer-events-none absolute inset-x-0 top-0 z-[60] flex h-12 items-center justify-between px-8 text-[15px] font-semibold transition-colors ${darkStatus ? 'text-ink' : 'text-white'}`}
            >
              <span className="font-display">{time}</span>
              <span className="flex items-center gap-1.5">
                <SignalIcon className="size-4" />
                <WifiIcon className="size-4" />
                <BatteryFullIcon className="size-5" />
              </span>
            </div>
            <div className="pointer-events-none absolute top-3 left-1/2 z-[61] h-8 w-28 -translate-x-1/2 rounded-full bg-black" />
            <div
              className="relative flex min-h-0 flex-1 flex-col pt-0"
              style={{
                '--safe-top': '44px',
              }}
            >
              {children}
            </div>
          </div>
        </div>
      </div>
    );
  } else {
    return (
      // --keyboard-height solo existe en la app nativa (ver lib/native.js); en la web vale 0.
      <div className="relative flex h-[calc(100dvh-var(--keyboard-height,0px))] flex-col overflow-hidden bg-cream">
        {children}
      </div>
    );
  }
}
