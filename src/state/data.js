// Seed data for the demo. Dates follow the Figma file: "today" is Mon, Oct 5 2026.
export const TODAY = new Date(2026, 9, 5);

export const DAYS = [
  { key: 'mon', label: 'Monday', short: 'Mon' },
  { key: 'tue', label: 'Tuesday', short: 'Tue' },
  { key: 'wed', label: 'Wednesday', short: 'Wed' },
  { key: 'thu', label: 'Thursday', short: 'Thu' },
  { key: 'fri', label: 'Friday', short: 'Fri' },
  { key: 'sat', label: 'Saturday', short: 'Sat' },
  { key: 'sun', label: 'Sunday', short: 'Sun' },
];

const h = (hh, mm = 0) => hh * 60 + mm;

export const initialWeek = {
  mon: { on: true, blocks: [[h(10), h(13)], [h(15), h(18)]] },
  tue: { on: true, blocks: [[h(10), h(13)], [h(14), h(18)]] },
  wed: { on: true, blocks: [[h(10), h(18)]] },
  thu: { on: true, blocks: [[h(11), h(13)], [h(14), h(18)]] },
  fri: { on: true, blocks: [[h(10), h(16)]] },
  sat: { on: true, blocks: [[h(11), h(14)]] },
  sun: { on: false, blocks: [] },
};

export const RULE_OPTIONS = {
  break: ['No break', '5 min', '10 min', '15 min', '30 min'],
  notice: ['2 hours', '6 hours', '12 hours', '24 hours', '48 hours'],
  ahead: ['7 days ahead', '14 days ahead', '30 days ahead', '60 days ahead', '90 days ahead'],
};
export const RECOMMENDED_RULES = { break: '15 min', notice: '24 hours', ahead: '30 days ahead' };

export const initialAvailability = {
  timezone: 'Asia/Kolkata (IST)',
  week: initialWeek,
  unavailable: [{ id: 'u1', start: '2026-10-15', end: '2026-10-18', note: 'Travelling' }],
  rules: { ...RECOMMENDED_RULES },
  pricing: { video30: 1500, video15: 900, voice30: 1200, voice15: 800 },
};

export const TIMEZONES = [
  'Asia/Kolkata (IST)', 'Asia/Dubai (GST)', 'Asia/Singapore (SGT)', 'Europe/London (GMT)', 'America/New_York (ET)',
];

export const initialRequests = [
  {
    id: 'r1', audience: 'fan', name: 'Priya Sharma', first: 'Priya', handle: '@priya.wellness', note: 'First-time booking', since: 'Fan since Aug 2026',
    type: 'Video', duration: 30, price: 1500, date: 'Thu, Oct 8', dateShort: 'Thu', day: 8, time: '4:00 – 4:30 PM', start: '4:00 PM',
    respondIn: '22h', conflict: true, avatarBg: '#7A4D8B',
    message: '“Excited to chat about my wellness routine — first time booking! I’d love tips on building a morning habit.”',
    preview: '"Excited to chat about my wellness routine — first time booking!"',
  },
  {
    id: 'r2', audience: 'fan', name: 'Rohan Mehta', first: 'Rohan', handle: '@rohan.lifts', note: 'Booked 2 calls before', since: 'Fan since Mar 2026',
    type: 'Voice', duration: 15, price: 800, date: 'Fri, Oct 9', dateShort: 'Fri', day: 9, time: '11:00 – 11:15 AM', start: '11:00 AM',
    respondIn: '40h', conflict: false, avatarBg: '#D0B229',
    message: '“Quick fitness Q&A, following up on your last reel.”',
    preview: '"Quick fitness Q&A, following up on your last reel."',
  },
  {
    id: 'r3', audience: 'brand', name: 'Nike India', first: 'Nike', handle: '@nike.india', note: 'Barter-eligible', since: 'Brand partner since Sep 2026',
    type: 'Video', duration: 30, price: 0, date: 'Tue, Oct 6', dateShort: 'Tue', day: 6, time: '3:00 – 3:30 PM', start: '3:00 PM',
    respondIn: '30h', conflict: false, barter: true,
    message: '“We’d love to discuss a product-seeding collaboration for the festive campaign. Open to barter or paid.”',
    preview: '"We’d love to discuss a product-seeding collaboration for the festive campaign."',
  },
  {
    id: 'r4', audience: 'brand', name: 'Zomato', first: 'Zomato', handle: '@zomato', note: 'New brand request', since: 'Brand partner since Aug 2026',
    type: 'Voice', duration: 15, price: 2000, date: 'Wed, Oct 7', dateShort: 'Wed', day: 7, time: '12:00 – 12:15 PM', start: '12:00 PM',
    respondIn: '44h', conflict: false,
    message: '“Quick intro call to talk about a food-series sponsorship.”',
    preview: '"Quick intro call to talk about a food-series sponsorship."',
  },
];

export const initialUpcoming = [
  { id: 'c1', name: 'Kabir Singh', dayLabel: 'TODAY', day: 5, today: true, time: '4:00 – 4:30 PM', type: 'Video', duration: 30, price: 1500, avatarBg: '#73C255' },
  { id: 'c2', name: 'Ananya Rao', dayLabel: 'WED', day: 7, time: '6:00 – 6:15 PM', type: 'Voice', duration: 15, price: 800, avatarBg: '#7A4D8B' },
  { id: 'c3', name: 'Meera Iyer', dayLabel: 'SAT', day: 10, time: '12:00 – 12:30 PM', type: 'Video', duration: 30, price: 1500, avatarBg: '#7A4D8B' },
];

// Calls already booked later in October — used to warn when blocking days.
export const bookedCalls = [
  { date: '2026-10-21', who: 'Ananya Rao', when: 'Wed, Oct 21 · 6:00 PM · Voice' },
  { date: '2026-10-22', who: 'Mamaearth', when: 'Thu, Oct 22 · 2:00 PM · Video' },
];

export const SITE_COLORS = [
  { name: 'Purple', hex: '#592EFF' },
  { name: 'Charcoal', hex: '#000100' },
  { name: 'Orange', hex: '#FF4D00' },
  { name: 'Red', hex: '#E9281F' },
];
export const SITE_FONTS = ['Geist', 'Figtree', 'DM Sans', 'Urbanist'];

export const TAKEN_USERNAMES = ['aanya', 'maya', 'admin', 'creator'];
export const EXISTING_ACCOUNTS = ['aanya@example.com'];
