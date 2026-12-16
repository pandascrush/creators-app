// Time helpers — minutes since midnight <-> "10:00 AM" labels.
export const fmt = (m) => {
  const hh = Math.floor(m / 60) % 24;
  const mm = m % 60;
  const ap = hh < 12 ? 'AM' : 'PM';
  const h12 = hh % 12 === 0 ? 12 : hh % 12;
  return `${h12}:${String(mm).padStart(2, '0')} ${ap}`;
};

// "10:00 AM – 1:00 PM" or, when both ends share AM/PM, "3:00 – 6:00 PM" (as in Figma).
export const fmtRange = ([a, b]) => {
  const A = fmt(a);
  const B = fmt(b);
  if (A.slice(-2) === B.slice(-2)) return `${A.slice(0, -3)} – ${B}`;
  return `${A} – ${B}`;
};

export const SLOTS = Array.from({ length: 48 }, (_, i) => i * 30); // every 30 min

export const overlaps = (blocks, [a, b], skip = -1) =>
  blocks.some(([x, y], i) => i !== skip && a < y && b > x);

export const sameBlocks = (a, b) =>
  a.length === b.length && a.every(([x, y], i) => b[i][0] === x && b[i][1] === y);

export const sortBlocks = (blocks) => [...blocks].sort((p, q) => p[0] - q[0]);

export const inr = (n) => `₹${n.toLocaleString('en-IN')}`;

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const WD = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
export const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export const parseIso = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
export const dayLabel = (d) => `${WD[d.getDay()]}, ${MONTHS[d.getMonth()]} ${d.getDate()}`;
export const monShort = (d) => MONTHS[d.getMonth()].toUpperCase();
export const MONTH_NAMES = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
