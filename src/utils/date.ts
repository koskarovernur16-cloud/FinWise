const pad = (n: number) => String(n).padStart(2, '0');

// monthIndex: 0 = январь ... 11 = декабрь
export const formatDate = (year: number, monthIndex: number, day: number) =>
  `${year}-${pad(monthIndex + 1)}-${pad(day)}`;

export const todayString = () => {
  const d = new Date();
  return formatDate(d.getFullYear(), d.getMonth(), d.getDate());
};
