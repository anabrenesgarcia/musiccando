// Progreso del estudiante (se guarda en el dispositivo con localStorage).

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { INSTRUMENTS } from '../data/instruments.js';
import { levelIndex } from '../data/levels.js';
import { SONGS_BY_LEVEL } from '../data/songs.js';
import { dayKey, daysBetween, isoWeek } from '../lib/dates.js';
import { rankAtWeekEnd } from '../lib/league.js';

export const MAX_HEARTS = 5;

export const HEART_REFILL_MS = 1800000;

export const PRICES = {
  refill: 50,
  freeze: 100,
};

const makeFriendCode = () => Math.random().toString(36).slice(2, 8).toUpperCase();

const INITIAL_STATE = {
  onboarded: false,
  name: '',
  level: 'A1',
  dailyGoal: 20,
  reason: '',
  joinedAt: Date.now(),
  friendCode: makeFriendCode(),
  xp: 0,
  xpByDay: {},
  gems: 100,
  hearts: MAX_HEARTS,
  heartsAt: Date.now(),
  streak: 0,
  bestStreak: 0,
  lastActive: null,
  freezes: 0,
  progress: {},
  words: {},
  writings: {},
  instrumentQuiz: [],
  chests: [],
  tier: 0,
  week: isoWeek(),
  weekXp: 0,
  lastPromotion: null,
  friends: [],
  shares: [],
  likes: [],
  sound: true,
  ttsRate: 0.85,
};

function streakUpdate(state) {
  const today = dayKey();
  if (state.lastActive === today) {
    return {
      patch: {},
      up: false,
    };
  }
  const gap = state.lastActive ? daysBetween(state.lastActive, today) : 99;
  let streak = 1;
  let freezes = state.freezes;
  if (gap === 1) {
    streak = state.streak + 1;
  } else if (gap > 1 && gap - 1 <= freezes && state.streak > 0) {
    freezes -= gap - 1;
    streak = state.streak + 1;
  }
  return {
    patch: {
      streak,
      freezes,
      lastActive: today,
      bestStreak: Math.max(state.bestStreak, streak),
    },
    up: true,
  };
}

function addXp(state, amount) {
  const today = dayKey();
  const sameWeek = state.week === isoWeek();
  return {
    xp: state.xp + amount,
    xpByDay: {
      ...state.xpByDay,
      [today]: (state.xpByDay[today] ?? 0) + amount,
    },
    weekXp: (sameWeek ? state.weekXp : 0) + amount,
    week: isoWeek(),
  };
}

export const unlockedInstruments = (xp) =>
  INSTRUMENTS.filter((instrument) => xp >= instrument.unlockXp).map((i) => i.id);

export const useProgress = create()(
  persist(
    (set, get) => ({
      ...INITIAL_STATE,
      finishOnboarding: ({ name, level, dailyGoal, reason }) =>
        set({
          onboarded: true,
          name: name.trim() || 'Amigo',
          level,
          dailyGoal,
          reason,
          joinedAt: Date.now(),
        }),
      tickHearts: () => {
        const state = get();
        if (state.hearts >= MAX_HEARTS) {
          return set({
            heartsAt: Date.now(),
          });
        }
        const elapsed = Math.floor((Date.now() - state.heartsAt) / HEART_REFILL_MS);
        if (elapsed > 0) {
          const c = Math.min(MAX_HEARTS, state.hearts + elapsed);
          set({
            hearts: c,
            heartsAt: c >= MAX_HEARTS ? Date.now() : state.heartsAt + elapsed * HEART_REFILL_MS,
          });
        }
      },
      loseHeart: () => {
        const state = get();
        if (state.hearts >= MAX_HEARTS) {
          set({
            hearts: state.hearts - 1,
            heartsAt: Date.now(),
          });
        } else {
          set({
            hearts: Math.max(0, state.hearts - 1),
          });
        }
      },
      refillHearts: () => {
        const state = get();
        if (state.gems < PRICES.refill || state.hearts >= MAX_HEARTS) {
          return false;
        } else {
          set({
            gems: state.gems - PRICES.refill,
            hearts: MAX_HEARTS,
            heartsAt: Date.now(),
          });
          return true;
        }
      },
      buyFreeze: () => {
        const state = get();
        if (state.gems < PRICES.freeze || state.freezes >= 2) {
          return false;
        } else {
          set({
            gems: state.gems - PRICES.freeze,
            freezes: state.freezes + 1,
          });
          return true;
        }
      },
      completeLesson: ({ songId, correct, total, karaoke, words }) => {
        const state = get();
        const accuracy = total ? correct / total : 0;
        // karaoke es null si el alumno decidió no cantar: no le quita estrellas.
        const sangWell = karaoke === null || karaoke >= 70;
        const stars = accuracy >= 0.95 && sangWell ? 3 : accuracy >= 0.75 ? 2 : 1;
        const previous = state.progress[songId];
        const firstTime = !previous;
        const xpEarned =
          (firstTime ? 20 : 10) + Math.round(accuracy * 10) + (karaoke >= 70 ? 5 : 0);
        const gemsEarned = firstTime ? 10 + stars * 5 : stars === 3 ? 5 : 2;
        const instrumentsBefore = unlockedInstruments(state.xp);
        const { patch, up } = streakUpdate(state);
        const updatedWords = {
          ...state.words,
        };
        words.forEach(
          (word) =>
            (updatedWords[word] = {
              seen: (updatedWords[word]?.seen ?? 0) + 1,
              right: (updatedWords[word]?.right ?? 0) + 1,
            }),
        );
        set({
          ...addXp(state, xpEarned),
          ...patch,
          gems: state.gems + gemsEarned,
          words: updatedWords,
          progress: {
            ...state.progress,
            [songId]: {
              stars: Math.max(previous?.stars ?? 0, stars),
              best: Math.max(previous?.best ?? 0, Math.round(accuracy * 100)),
              completions: (previous?.completions ?? 0) + 1,
              karaoke: Math.max(previous?.karaoke ?? 0, karaoke ?? 0),
            },
          },
        });
        const instrumentsAfter = unlockedInstruments(get().xp);
        return {
          xp: xpEarned,
          gems: gemsEarned,
          stars,
          streakUp: up,
          newInstruments: instrumentsAfter.filter((B) => !instrumentsBefore.includes(B)),
        };
      },
      addPracticeXp: (xp, learnedWords) => {
        const state = get();
        const { patch } = streakUpdate(state);
        const updatedWords = {
          ...state.words,
        };
        learnedWords.forEach(
          (learnedWord) =>
            (updatedWords[learnedWord] = {
              seen: (updatedWords[learnedWord]?.seen ?? 0) + 1,
              right: (updatedWords[learnedWord]?.right ?? 0) + 1,
            }),
        );
        set({
          ...addXp(state, xp),
          ...patch,
          words: updatedWords,
          hearts: Math.min(MAX_HEARTS, state.hearts + 1),
        });
      },
      saveWriting: (songId, text) => set({ writings: { ...get().writings, [songId]: text } }),
      seeWord: (word) => {
        const state = get();
        set({
          words: {
            ...state.words,
            [word]: {
              seen: (state.words[word]?.seen ?? 0) + 1,
              right: state.words[word]?.right ?? 0,
            },
          },
        });
      },
      openChest: (level) => {
        const state = get();
        if (state.chests.includes(level)) {
          return 0;
        }
        const gems = 30 + levelIndex(level) * 10;
        set({
          chests: [...state.chests, level],
          gems: state.gems + gems,
        });
        return gems;
      },
      passInstrumentQuiz: (instrumentId) => {
        const state = get();
        if (!state.instrumentQuiz.includes(instrumentId)) {
          set({
            instrumentQuiz: [...state.instrumentQuiz, instrumentId],
            gems: state.gems + 5,
            ...addXp(state, 5),
          });
        }
      },
      syncWeek: () => {
        const state = get();
        const currentWeek = isoWeek();
        if (state.week === currentWeek) {
          return;
        }
        const promoted =
          state.weekXp > 0 && rankAtWeekEnd(state.weekXp, state.tier, state.week) <= 3;
        set({
          week: currentWeek,
          weekXp: 0,
          tier: promoted ? Math.min(5, state.tier + 1) : state.tier,
          lastPromotion: promoted ? state.week : state.lastPromotion,
        });
      },
      addFriend: (friend) => {
        const state = get();
        if (
          !state.friends.some((c) => c.code === friend.code) &&
          friend.code !== state.friendCode
        ) {
          set({
            friends: [friend, ...state.friends],
          });
        }
      },
      share: (entry) =>
        set({
          shares: [entry, ...get().shares].slice(0, 30),
        }),
      toggleLike: (id) => {
        const likes = get().likes;
        set({
          likes: likes.includes(id) ? likes.filter((like) => like !== id) : [...likes, id],
        });
      },
      set: (patch) => set(patch),
      reset: () =>
        set({
          ...INITIAL_STATE,
          friendCode: makeFriendCode(),
          joinedAt: Date.now(),
          heartsAt: Date.now(),
        }),
    }),
    {
      name: 'musiccando-app-v1',
      version: 1,
    },
  ),
);

export const xpToday = (state) => state.xpByDay[dayKey()] ?? 0;

// Modo revisión: VITE_REVIEW=1 al compilar abre todas las canciones para poder revisarlas.
const REVIEW_MODE = import.meta.env.VITE_REVIEW === '1';

export function isSongUnlocked(songId, state) {
  const index = SONGS_BY_LEVEL.findIndex((f) => f.id === songId);
  const song = SONGS_BY_LEVEL[index];
  if (!song) {
    return false;
  }
  if (
    REVIEW_MODE ||
    state.progress[songId] ||
    levelIndex(song.level) < levelIndex(state.level) ||
    (SONGS_BY_LEVEL.findIndex((f) => f.level === song.level) === index &&
      levelIndex(song.level) <= levelIndex(state.level))
  ) {
    return true;
  }
  const previous = SONGS_BY_LEVEL[index - 1];
  return !!previous && !!state.progress[previous.id];
}

export function nextSong(state) {
  const available = SONGS_BY_LEVEL.filter(
    (l) => isSongUnlocked(l.id, state) && !state.progress[l.id],
  );
  return (
    available.find((l) => levelIndex(l.level) >= levelIndex(state.level)) ?? available[0] ?? null
  );
}

export function isStreakActive(state) {
  if (state.lastActive) {
    return daysBetween(state.lastActive, dayKey()) <= 1;
  } else {
    return false;
  }
}
