import {
  EighthNotes as EighthNotesIcon,
  House as HouseIcon,
  Map as MapIcon,
  Trophy as TrophyIcon,
  User as UserIcon,
} from 'lucide-react';
import { sfx } from '../lib/sounds.js';
import { useUI } from '../store/useUI.js';
import { useT } from '../lib/i18n.js';

const TABS = [
  {
    id: 'home',
    icon: HouseIcon,
  },
  {
    id: 'songs',
    icon: EighthNotesIcon,
  },
  {
    id: 'map',
    icon: MapIcon,
  },
  {
    id: 'league',
    icon: TrophyIcon,
  },
  {
    id: 'profile',
    icon: UserIcon,
  },
];

export function TabBar() {
  const t = useT();
  const tab = useUI((s) => s.tab);
  const go = useUI((s) => s.go);
  return (
    <nav
      className="relative z-30 grid shrink-0 grid-cols-5 border-t border-black/5 bg-white pt-2 pb-[max(10px,env(safe-area-inset-bottom))]"
      aria-label={t('tabs.nav')}
    >
      {TABS.map(({ id, icon: Icon }) => {
        const d = tab === id;
        return (
          <button
            key={id}
            onClick={() => {
              sfx.tap();
              go(id);
            }}
            aria-current={d ? 'page' : undefined}
            className={`flex flex-col items-center gap-1 py-1 text-[12px] font-semibold transition ${d ? 'text-brand' : 'text-black/40 hover:text-black/60'}`}
          >
            <Icon className={`size-6 ${d ? 'stroke-[2.4]' : ''}`} />
            {t(`tabs.${id}`)}
          </button>
        );
      })}
    </nav>
  );
}
