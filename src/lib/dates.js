// Utilidades de fechas: claves de día, semana ISO y textos de tiempo.

export function isoWeek(date = new Date()) {
  const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  const weekday = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - weekday);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  const week = Math.ceil(((d.getTime() - yearStart.getTime()) / 86400000 + 1) / 7);
  return `${d.getUTCFullYear()}-W${String(week).padStart(2, '0')}`;
}

export const dayKey = (date = new Date()) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;

export function daysBetween(from, to) {
  const [l, o, c] = from.split('-').map(Number);
  const [d, f, m] = to.split('-').map(Number);
  return Math.round((Date.UTC(d, f - 1, m) - Date.UTC(l, o - 1, c)) / 86400000);
}

export const todayLabel = (locale) =>
  new Date().toLocaleDateString(locale, {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });

export function lastSevenDays() {
  return Array.from(
    {
      length: 7,
    },
    (a, i) => {
      const l = new Date();
      l.setDate(l.getDate() - (6 - i));
      return dayKey(l);
    },
  );
}

export function clockTime() {
  const now = new Date();
  return `${now.getHours()}:${String(now.getMinutes()).padStart(2, '0')}`;
}

// Tiempo que queda de semana, en días si faltan más de 24 horas.
export function timeUntilWeekEnds() {
  const now = new Date();
  const nextMonday = new Date(now);
  nextMonday.setDate(now.getDate() + ((7 - ((now.getDay() + 6) % 7)) % 7 || 7));
  nextMonday.setHours(0, 0, 0, 0);
  const hours = Math.max(0, Math.round((nextMonday.getTime() - now.getTime()) / 3600000));
  if (hours > 24) {
    const days = Math.floor(hours / 24);
    return { unit: days === 1 ? 'day' : 'days', count: days };
  } else {
    return { unit: 'hours', count: hours };
  }
}

export const formatAgo = (minutes) =>
  minutes < 60 ? `${minutes} min` : `${Math.floor(minutes / 60)} h`;
