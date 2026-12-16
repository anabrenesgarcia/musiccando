// Simulación de la liga y de la comunidad (determinista a partir de un hash).

import { BOTS, FEED_TEMPLATES } from '../data/league.js';
import { isoWeek } from './dates.js';

function hashString(str) {
  let hash = 2166136261;
  for (let l = 0; l < str.length; l++) {
    hash = Math.imul(hash ^ str.charCodeAt(l), 16777619);
  }
  return Math.abs(hash);
}

const botWeeklyXp = (name, pace, tier, week) =>
  (60 + (hashString(name + week) % 140)) * pace * (1 + tier * 0.35);

export function botXpSoFar(name, pace, tier, now = new Date()) {
  const weekProgress = (((now.getDay() + 6) % 7) + now.getHours() / 24) / 7;
  return Math.round(botWeeklyXp(name, pace, tier, isoWeek(now)) * (0.15 + weekProgress * 1.1));
}

export function rankAtWeekEnd(myXp, tier, week) {
  return (
    BOTS.map((bot) => Math.round(botWeeklyXp(bot.name, bot.pace, tier, week) * 1.25)).filter(
      (c) => c > myXp,
    ).length + 1
  );
}

export function communityFeed(songTitles, now = new Date()) {
  const seed = hashString(now.toDateString());
  return BOTS.slice(0, 6).map((o, c) => {
    const d = songTitles[(seed + c * 7) % songTitles.length];
    const f = FEED_TEMPLATES[(seed + c) % FEED_TEMPLATES.length](d);
    return {
      who: o,
      text: f,
      minutesAgo: 5 + ((seed >> c) % 300),
      likes: (seed + c * 13) % 24,
    };
  });
}

export function friendFromCode(code) {
  const bot = BOTS[hashString(code.toUpperCase()) % BOTS.length];
  return {
    code: code.toUpperCase(),
    name: bot.name,
    avatar: bot.avatar,
    country: bot.country,
  };
}
