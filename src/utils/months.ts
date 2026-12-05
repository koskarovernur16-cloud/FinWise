// Figma 9.3 / 9.4 тізімдері үшін: айға бөлу және «18:27 - April 30» түріндегі жазу

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

const parse = (date: string) => {
  const [y, m, d] = date.split('-').map(Number);
  return { y, m: m - 1, d };
};

export const monthName = (date: string) => MONTHS[parse(date).m] ?? '';

// '2026-04-30', '18:27' → '18:27 - April 30'
export const timeAndDay = (date: string, time?: string) => {
  const { m, d } = parse(date);
  const day = `${MONTHS[m] ?? ''} ${String(d).padStart(2, '0')}`;
  return time ? `${time} - ${day}` : day;
};

// '2026-04-30' → 'April 30, 2026' (Add Expenses формасы)
export const prettyDate = (date: string) => {
  const { y, m, d } = parse(date);
  return `${MONTHS[m] ?? ''} ${d}, ${y}`;
};

export const nowTime = () => {
  const n = new Date();
  return `${n.getHours()}:${String(n.getMinutes()).padStart(2, '0')}`;
};

// YYYY-MM-DD форматын тексеру
export const isValidDate = (date: string) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return false;
  const { y, m, d } = parse(date);
  const check = new Date(y, m, d);
  return check.getFullYear() === y && check.getMonth() === m && check.getDate() === d;
};

// Жаңадан ескіге сұрыптап, айлар бойынша топтайды
export function groupByMonth<T extends { date: string; time?: string }>(items: T[]) {
  const sorted = [...items].sort((a, b) =>
    (b.date + pad(b.time)).localeCompare(a.date + pad(a.time)),
  );

  const groups: { key: string; title: string; items: T[] }[] = [];
  for (const item of sorted) {
    const key = item.date.slice(0, 7); // '2026-04'
    const last = groups[groups.length - 1];
    if (last && last.key === key) last.items.push(item);
    else groups.push({ key, title: monthName(item.date), items: [item] });
  }
  return groups;
}

// '9:30' → '09:30' (дұрыс сұрыптау үшін)
const pad = (time?: string) => (time ?? '00:00').padStart(5, '0');
