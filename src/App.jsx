import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PhoneFrame } from './components/PhoneFrame.jsx';
import { TabBar } from './components/TabBar.jsx';
import { WordSheet } from './components/WordSheet.jsx';
import { findMethod } from './data/methods.js';
import { findSong } from './data/songs.js';
import { CountrySheet } from './screens/CountrySheet.jsx';
import { Home } from './screens/Home.jsx';
import { InstrumentSheet } from './screens/InstrumentSheet.jsx';
import { League } from './screens/League.jsx';
import { Lesson } from './screens/lesson/Lesson.jsx';
import { MethodLesson } from './screens/lesson/MethodLesson.jsx';
import { MapScreen } from './screens/MapScreen.jsx';
import { Onboarding } from './screens/Onboarding.jsx';
import { Profile } from './screens/Profile.jsx';
import { Shop } from './screens/Shop.jsx';
import { SongDetail } from './screens/SongDetail.jsx';
import { Songs } from './screens/Songs.jsx';
import { useProgress } from './store/useProgress.js';
import { useUI } from './store/useUI.js';

export function App() {
  const onboarded = useProgress((s) => s.onboarded);
  const tickHearts = useProgress((s) => s.tickHearts);
  const syncWeek = useProgress((s) => s.syncWeek);
  const { tab, overlay, toast, open, close } = useUI();
  const [retesting, setRetesting] = useState(false);
  useEffect(() => {
    tickHearts();
    syncWeek();
    const timer = setInterval(tickHearts, 30000);
    return () => clearInterval(timer);
  }, [tickHearts, syncWeek]);
  useEffect(() => {
    if (!onboarded) {
      useUI.getState().go('home');
    }
  }, [onboarded]);
  useEffect(() => {
    if (!onboarded) {
      return;
    }
    const g = new URLSearchParams(location.search).get('song');
    if (g && findSong(g)) {
      open({
        type: 'song',
        songId: g,
      });
      history.replaceState(null, '', location.pathname);
    }
  }, [onboarded, open]);
  return (
    <PhoneFrame
      darkStatus={
        !onboarded || retesting || overlay?.type === 'lesson' || overlay?.type === 'practice'
      }
    >
      {!onboarded || retesting ? (
        <Onboarding
          key={retesting ? 'retest' : 'first'}
          retest={retesting}
          onDone={() => setRetesting(false)}
        />
      ) : (
        <>
          <div className="relative flex min-h-0 flex-1 flex-col">
            {tab === 'home' && <Home />}
            {tab === 'songs' && <Songs />}
            {tab === 'map' && <MapScreen />}
            {tab === 'league' && <League />}
            {tab === 'profile' && <Profile onRetest={() => setRetesting(true)} />}
          </div>
          <TabBar />
          {overlay?.type === 'song' && <SongDetail key={overlay.songId} songId={overlay.songId} />}
          {overlay?.type === 'lesson' &&
            (findMethod(overlay.songId) ? (
              <MethodLesson
                key={overlay.songId}
                song={findSong(overlay.songId)}
                method={findMethod(overlay.songId)}
              />
            ) : (
              <Lesson key={overlay.songId} songId={overlay.songId} />
            ))}
          {overlay?.type === 'practice' && <Lesson />}
          {overlay?.type === 'country' && <CountrySheet id={overlay.id} onClose={close} />}
          {overlay?.type === 'instrument' && (
            <InstrumentSheet key={overlay.id} id={overlay.id} onClose={close} />
          )}
          {overlay?.type === 'shop' && <Shop onClose={close} />}
        </>
      )}
      <WordSheet />
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{
              y: -20,
              opacity: 0,
            }}
            animate={{
              y: 0,
              opacity: 1,
            }}
            exit={{
              y: -20,
              opacity: 0,
            }}
            className="pointer-events-none absolute inset-x-4 top-[calc(max(var(--safe-top,0px),env(safe-area-inset-top))+12px)] z-[90] rounded-2xl bg-ink px-4 py-3 text-center font-semibold text-white shadow-xl"
            role="status"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </PhoneFrame>
  );
}
