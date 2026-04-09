export const MONTHLY_QUOTES = [
  "New year, new chapter. Make it a story worth telling.",
  "Love is in the air, but focus is in the mind.",
  "Spring is nature's way of saying, 'Let's party!'",
  "April showers bring May flowers and fresh starts.",
  "Bloom where you are planted this month.",
  "Hello sunshine! Let your dreams be your wings.",
  "Adventure awaits in the golden haze of July.",
  "Harvest your dreams and transform your world.",
  "Simplify, breathe, and enjoy the crisp morning air.",
  "Fall in love with the process of becoming.",
  "Gratitude turns what we have into enough.",
  "May your days be merry and your heart be light."
];

export const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

export const DAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export const HERO_IMAGES = [
  '/hero1.jpg',
  '/hero1.jpg',
  '/hero1.jpg',
  '/hero1.jpg',
  '/hero1.jpg',
  '/hero1.jpg',
  '/hero1.jpg',
  '/hero1.jpg',
  '/hero1.jpg',
  '/hero1.jpg',
  '/hero1.jpg',
  '/hero1.jpg',
];

export function getCalendarDays(year, month) {
  const firstDay = new Date(year, month, 1).getDay(); // 0=Sun
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const prevMonthDays = new Date(year, month, 0).getDate();

  const days = [];

  // Prefix days from previous month (mark as not current)
  for (let i = firstDay - 1; i >= 0; i--) {
    days.push({
      date: new Date(year, month - 1, prevMonthDays - i),
      isCurrentMonth: false,
    });
  }

  // Current month days
  for (let d = 1; d <= daysInMonth; d++) {
    days.push({
      date: new Date(year, month, d),
      isCurrentMonth: true,
    });
  }

  // Suffix days to fill to 42 (standard 6 rows) - mark as not current
  const remaining = 42 - days.length;
  for (let d = 1; d <= remaining; d++) {
    days.push({
      date: new Date(year, month + 1, d),
      isCurrentMonth: false,
    });
  }

  return days;
}


export function isSameDay(a, b) {
  if (!a || !b) return false;
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

export function isToday(date) {
  return isSameDay(date, new Date());
}

export function formatFullDate(date) {
  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export function formatShortRange(start, end) {
  if (!start) return '';
  const opts = { month: 'short', day: 'numeric' };
  const s = start.toLocaleDateString('en-US', opts);
  if (!end || isSameDay(start, end)) return s;
  return `${s} – ${end.toLocaleDateString('en-US', opts)}`;
}
