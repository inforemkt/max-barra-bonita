export type OpeningStatus = {
  isOpen: boolean;
  text: string;
};

// Mon–Fri 7h–23h; Saturdays, Sundays and holidays 8h–22h (Brasília time).
const holidays = new Set([
  "1/1",
  "20/1",
  "21/4",
  "23/4",
  "1/5",
  "7/9",
  "12/10",
  "2/11",
  "15/11",
  "20/11",
  "25/12",
]);

function easterSunday(year: number): number {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return Date.UTC(year, month - 1, day);
}

function hoursFor(date: Date): { opensAt: number; closesAt: number } {
  const year = date.getUTCFullYear();
  const goodFriday = easterSunday(year) - 2 * 864e5;
  const isHoliday =
    holidays.has(`${date.getUTCDate()}/${date.getUTCMonth() + 1}`) ||
    date.getTime() === goodFriday;
  const weekday = date.getUTCDay();
  return weekday === 0 || weekday === 6 || isHoliday
    ? { opensAt: 8, closesAt: 22 }
    : { opensAt: 7, closesAt: 23 };
}

export function getOpeningStatus(now: Date): OpeningStatus {
  const formatter = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Sao_Paulo",
    year: "numeric",
    month: "numeric",
    day: "numeric",
    hour: "numeric",
    minute: "numeric",
    hour12: false,
  });
  const parts = Object.fromEntries(
    formatter.formatToParts(now).map(({ type, value }) => [type, value]),
  );
  const year = Number(parts.year);
  const month = Number(parts.month);
  const day = Number(parts.day);
  const hour = Number(parts.hour) % 24;
  const minute = Number(parts.minute);
  const today = Date.UTC(year, month - 1, day);
  const { opensAt, closesAt } = hoursFor(new Date(today));
  const minutes = hour * 60 + minute;
  const isOpen = minutes >= opensAt * 60 && minutes < closesAt * 60;

  if (isOpen) {
    return { isOpen, text: `Aberto agora · até às ${closesAt}h` };
  }

  // Before opening, the next opening is today; after closing, it is tomorrow.
  const nextOpensAt =
    minutes < opensAt * 60
      ? opensAt
      : hoursFor(new Date(today + 864e5)).opensAt;
  return { isOpen, text: `Fechado agora · abre às ${nextOpensAt}h` };
}
