import { deflateSync } from 'node:zlib';
import { expect, test as base } from '@playwright/test';

const SHOTS = 'tests/screens';

// Minimal valid PNG (solid-colour gradient) so the crop flow has a real image to read.
function makePng(w = 400, h = 400) {
  const crcTable = Array.from({ length: 256 }, (_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c >>> 0; });
  const crc = (buf) => { let c = 0xffffffff; for (const b of buf) c = crcTable[(c ^ b) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
  const chunk = (type, data) => {
    const len = Buffer.alloc(4); len.writeUInt32BE(data.length);
    const td = Buffer.concat([Buffer.from(type), data]);
    const c = Buffer.alloc(4); c.writeUInt32BE(crc(td));
    return Buffer.concat([len, td, c]);
  };
  const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4); ihdr[8] = 8; ihdr[9] = 2;
  const raw = Buffer.alloc((w * 3 + 1) * h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = y * (w * 3 + 1) + 1 + x * 3; raw[i] = (x * 255) / w; raw[i + 1] = (y * 255) / h; raw[i + 2] = 160; }
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ihdr), chunk('IDAT', deflateSync(raw)), chunk('IEND', Buffer.alloc(0))]);
}
const PNG = makePng();

// Every test collects console errors / page errors and fails if any appear.
const test = base.extend({
  page: async ({ page }, provide) => {
    const errors = [];
    page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
    page.on('pageerror', (e) => errors.push(String(e)));
    await provide(page);
    expect(errors, 'console errors').toEqual([]);
  },
});

const shot = (page, name) => page.screenshot({ path: `${SHOTS}/${name}.png`, fullPage: true });

async function continueEmail(page, email) {
  await page.goto('/signin');
  await page.getByLabel('Email').fill(email);
  await page.getByRole('button', { name: 'Continue with Email' }).click();
}

async function login(page) {
  await continueEmail(page, 'aanya@example.com');
  await page.getByLabel('Password', { exact: true }).fill('password123');
  await page.getByRole('button', { name: 'Log In' }).click();
  await expect(page).toHaveURL(/\/bookings$/);
}

async function setupBookings(page) {
  await login(page);
  await page.getByRole('button', { name: /Set up bookings/ }).click();
  await expect(page).toHaveURL(/availability/);
  await page.getByRole('button', { name: 'Save availability' }).waitFor();
}

// Saves availability once so the Bookings home (requests + upcoming) is shown.
async function reachBookingsHome(page) {
  await setupBookings(page);
  await page.getByRole('checkbox', { name: 'Sunday available' }).click(); // make a change so Save is enabled
  await page.getByRole('button', { name: 'Save availability' }).click();
  await expect(page).toHaveURL(/\/bookings$/, { timeout: 8000 });
  await expect(page.getByRole('heading', { name: 'Bookings' })).toBeVisible();
}

const needsCount = (page) => page.getByLabel('Requests needing a response');
const requestCards = (page) => page.locator('article.req');

// ───────────────────────────── Login ─────────────────────────────
test.describe('Login & onboarding', () => {
  test('invalid email shows an error', async ({ page }) => {
    await page.goto('/signin');
    await shot(page, 'login-01-signin');
    await page.getByLabel('Email').fill('not-an-email');
    await page.getByRole('button', { name: 'Continue with Email' }).click();
    await expect(page.getByText('Please enter a valid email address.')).toBeVisible();
    await shot(page, 'login-02-invalid-email');
  });

  test('existing account: wrong password, forgot password, check inbox', async ({ page }) => {
    await continueEmail(page, 'aanya@example.com');
    await expect(page.getByRole('heading', { name: 'Enter your password' })).toBeVisible();
    await shot(page, 'login-03-enter-password');
    await page.getByLabel('Password', { exact: true }).fill('short');
    await page.getByRole('button', { name: 'Log In' }).click();
    await expect(page.getByText('Incorrect password')).toBeVisible();
    await shot(page, 'login-04-wrong-password');
    await page.getByRole('button', { name: 'Forgot password?' }).click();
    await expect(page.getByRole('heading', { name: 'Reset your password' })).toBeVisible();
    await shot(page, 'login-05-reset');
    await page.getByRole('button', { name: 'Send Reset Link' }).click();
    await expect(page.getByRole('heading', { name: 'Check your inbox' })).toBeVisible();
    await shot(page, 'login-06-check-inbox');
  });

  test('new email: weak password error → profile', async ({ page }) => {
    await continueEmail(page, 'newperson@example.com');
    await expect(page.getByRole('heading', { name: 'Create a password' })).toBeVisible();
    await page.getByLabel('New password').fill('abc');
    await page.getByRole('button', { name: 'Create Account' }).click();
    await expect(page.getByText(/8\+ characters and include a letter, a number, and a symbol/)).toBeVisible();
    await shot(page, 'login-07-weak-password');
    await page.getByLabel('New password').fill('Str0ng!pass');
    await page.getByRole('button', { name: 'Create Account' }).click();
    await expect(page.getByRole('heading', { name: 'Complete your profile' })).toBeVisible();
    await shot(page, 'login-08-profile');
  });

  test('phone: OTP 000000 error, valid code → profile', async ({ page }) => {
    await page.goto('/signin');
    await page.getByRole('button', { name: 'Use Mobile Number' }).click();
    await page.getByLabel('Mobile number').fill('9876543210');
    await shot(page, 'login-09-phone');
    await page.getByRole('button', { name: 'Send Code' }).click();
    await expect(page.getByRole('heading', { name: 'Enter verification code' })).toBeVisible();
    await page.getByLabel('Digit 1').click();
    await page.keyboard.type('000000');
    await page.getByRole('button', { name: 'Verify' }).click();
    await expect(page.getByText("That code didn't match")).toBeVisible();
    await shot(page, 'login-10-otp-error');
    await page.getByLabel('Digit 1').click();
    await page.keyboard.type('123456');
    await page.getByRole('button', { name: 'Verify' }).click();
    await expect(page.getByRole('heading', { name: 'Complete your profile' })).toBeVisible();
  });

  test('profile: taken username suggestion, photo crop, website customise → dashboard', async ({ page }) => {
    await continueEmail(page, 'creator1@example.com');
    await page.getByLabel('New password').fill('Str0ng!pass');
    await page.getByRole('button', { name: 'Create Account' }).click();

    await page.getByLabel('First Name').fill('Aanya');
    await page.getByLabel('Last Name').fill('Kapoor');
    await page.getByLabel('Username').fill('aanya');
    await page.getByRole('button', { name: 'Continue' }).click();
    await expect(page.getByText('This username is already taken.')).toBeVisible();
    await shot(page, 'login-11-username-taken');
    await page.locator('.p-suggest button').first().click();
    await expect(page.getByText('This username is already taken.')).toHaveCount(0);
    await expect(page.getByLabel('Username')).not.toHaveValue('aanya');

    // missing photo
    await page.getByRole('button', { name: 'Continue' }).click();
    await expect(page.getByText('A profile photo is required')).toBeVisible();
    await shot(page, 'login-12-photo-required');

    // upload → crop → save
    await page.locator('input[type=file]').setInputFiles({ name: 'me.png', mimeType: 'image/png', buffer: PNG });
    await expect(page.getByRole('button', { name: 'Save Photo' })).toBeEnabled();
    await shot(page, 'login-13-crop');
    await page.getByRole('button', { name: 'Save Photo' }).click();
    await expect(page.getByRole('button', { name: 'Replace photo', exact: true })).toBeVisible();
    await shot(page, 'login-14-photo-saved');

    await page.getByRole('button', { name: 'Continue' }).click();
    await expect(page).toHaveURL(/onboarding\/website/);
    await shot(page, 'login-15-website');

    // colour + font
    const swatches = page.getByRole('radiogroup', { name: 'Color' }).getByRole('radio');
    await swatches.nth(2).click();
    await expect(swatches.nth(2)).toHaveAttribute('aria-checked', 'true');
    const fonts = page.getByRole('radiogroup', { name: 'Font' }).getByRole('radio');
    await fonts.nth(1).click();
    await expect(fonts.nth(1)).toHaveAttribute('aria-checked', 'true');
    await shot(page, 'login-16-website-customised');
    await page.getByRole('button', { name: 'Skip to Dashboard' }).click();
    await expect(page).toHaveURL(/\/home$/);
    await shot(page, 'dashboard-home');
  });
});

// ───────────────────────────── Bookings / availability ─────────────────────────────
test.describe('Bookings setup & availability', () => {
  test('intro shows first, then Set hours & prices', async ({ page }) => {
    await login(page);
    await expect(page.getByRole('button', { name: /Set up bookings/ })).toBeVisible();
    await expect(page.locator('article.req')).toHaveCount(0);
    await shot(page, 'bookings-01-intro');
    await page.getByRole('button', { name: /Set hours & prices/ }).click();
    await expect(page).toHaveURL(/availability/);
    await shot(page, 'availability-01-default');
  });

  test('add hours, copy hours, unavailable days warning', async ({ page }) => {
    await setupBookings(page);

    // add hours on Monday
    await page.getByRole('button', { name: 'Add hours on Monday' }).click();
    await shot(page, 'availability-02-add-hours');
    await page.getByRole('button', { name: 'Save hours' }).click();
    await expect(page.getByRole('button', { name: 'Save availability' })).toBeEnabled();
    await shot(page, 'availability-03-hours-added');

    // copy hours
    const monday = page.locator('.day', { hasText: 'Monday' });
    await monday.getByRole('button', { name: 'Copy' }).click();
    await expect(page.getByRole('dialog', { name: /Copy Monday/ })).toBeVisible();
    await shot(page, 'availability-04-copy-hours');
    await page.getByRole('button', { name: /^Copy to/ }).click();
    await expect(page.getByRole('dialog', { name: /Copy Monday/ })).toHaveCount(0);
    await shot(page, 'availability-05-copied');

    // unavailable days Oct 20–22 → booked-calls warning
    await page.getByRole('button', { name: 'Add unavailable days' }).click();
    await page.locator('.cal-d:not([disabled])', { hasText: /^20$/ }).click();
    await page.locator('.cal-d:not([disabled])', { hasText: /^22$/ }).click();
    await expect(page.getByText(/2 booked calls fall on these days/)).toBeVisible();
    await expect(page.locator('.um-warn')).toContainText('Ananya Rao');
    await shot(page, 'availability-06-unavailable-warning');
    await page.getByRole('dialog').getByRole('button', { name: 'Add unavailable days' }).click();
    await expect(page.locator('.override')).toHaveCount(2);
    await shot(page, 'availability-07-unavailable-added');
  });

  test('unsaved changes: Pricing tab modal, sidebar modal, then Save', async ({ page }) => {
    await setupBookings(page);
    await page.getByRole('button', { name: 'Add hours on Monday' }).click();
    await page.getByRole('button', { name: 'Save hours' }).click();

    // switch to Pricing
    await page.getByRole('tab', { name: 'Pricing' }).click();
    await expect(page.getByRole('heading', { name: 'Save changes to availability?' })).toBeVisible();
    await shot(page, 'availability-08-switch-tab-modal');
    await page.getByRole('button', { name: 'Stay on Availability' }).click();

    // leave via sidebar
    await page.getByRole('link', { name: 'Messages' }).click();
    await expect(page.getByRole('heading', { name: 'Save changes to availability?' })).toBeVisible();
    await shot(page, 'availability-09-leave-modal');
    await page.getByRole('button', { name: 'Keep editing' }).click();

    // pricing tab view (after save below) — first save
    await page.getByRole('button', { name: 'Save availability' }).click();
    await expect(page.getByRole('button', { name: 'Saving…' })).toBeVisible();
    await shot(page, 'availability-10-saving');
    await expect(page.getByText('Availability saved')).toBeVisible();
    await shot(page, 'availability-11-saved-toast');
    await expect(page).toHaveURL(/\/bookings$/);
    await expect(page.getByRole('heading', { name: 'Bookings' })).toBeVisible();
    await shot(page, 'bookings-02-home');
  });

  test('pricing tab', async ({ page }) => {
    await setupBookings(page);
    await page.getByRole('tab', { name: 'Pricing' }).click();
    await expect(page.getByRole('heading', { name: 'Call prices' })).toBeVisible();
    await shot(page, 'availability-12-pricing');
  });
});

// ───────────────────────────── Requests ─────────────────────────────
test.describe('Requests', () => {
  test('stat cards and Fans/Brands toggle filter', async ({ page }) => {
    await reachBookingsHome(page);
    // default tab = Fans
    await expect(page.getByRole('tab', { name: 'Fans' })).toHaveAttribute('aria-selected', 'true');
    await expect(requestCards(page)).toHaveCount(2);
    await expect(needsCount(page)).toHaveText('2');
    await expect(requestCards(page).first()).toContainText('Priya Sharma');
    await expect(page.locator('article.req .chip', { hasText: /^Brand$/ })).toHaveCount(0);
    // stat cards
    await expect(page.getByTestId('card-needs')).toContainText('04');
    await expect(page.getByTestId('card-needs')).toContainText('2 from fans · 2 from brands');
    await expect(page.getByTestId('card-upcoming')).toContainText('Next: Today, 4:00 PM');
    await expect(page.getByText('₹24,300')).toBeVisible();
    await shot(page, 'requests-01-fans');

    await page.getByRole('tab', { name: 'Brands' }).click();
    await expect(requestCards(page)).toHaveCount(2);
    await expect(requestCards(page).first()).toContainText('Nike India');
    await expect(requestCards(page).first()).toContainText('Barter-eligible');
    await expect(requestCards(page).nth(1)).toContainText('Zomato');
    await expect(page.locator('article.req .chip', { hasText: /^Brand$/ })).toHaveCount(2);
    await expect(needsCount(page)).toHaveText('2');
    await shot(page, 'requests-02-brands');
  });

  test('view details panel and decline flow work on both tabs', async ({ page }) => {
    await reachBookingsHome(page);
    // fan: details panel
    await requestCards(page).first().getByRole('button', { name: /View details/ }).click();
    const panel = page.getByRole('dialog', { name: /Priya Sharma/ });
    await expect(panel).toBeVisible();
    await shot(page, 'requests-03-details-panel');
    await page.keyboard.press('Escape');
    await expect(panel).toHaveCount(0);

    // fan: decline → toast → undo
    await requestCards(page).first().getByRole('button', { name: 'Decline' }).click();
    await expect(page.getByRole('heading', { name: /Decline Priya/ })).toBeVisible();
    await shot(page, 'requests-04-decline-modal');
    await page.getByRole('button', { name: 'Decline request' }).click();
    await expect(page.getByText(/Request declined · Priya is refunded ₹1,500/)).toBeVisible();
    await expect(requestCards(page)).toHaveCount(1);
    await expect(needsCount(page)).toHaveText('1');
    await expect(page.getByTestId('card-needs')).toContainText('03');
    await shot(page, 'requests-05-declined-toast');
    await page.getByRole('status').getByRole('button', { name: 'Undo' }).click();
    await expect(requestCards(page)).toHaveCount(2);
    await expect(page.getByTestId('card-needs')).toContainText('04');

    // brand: details + decline
    await page.getByRole('tab', { name: 'Brands' }).click();
    await requestCards(page).first().getByRole('button', { name: /View details/ }).click();
    await expect(page.getByRole('dialog', { name: /Nike India/ })).toBeVisible();
    await shot(page, 'requests-06-brand-panel');
    await page.getByRole('dialog', { name: /Nike India/ }).getByRole('button', { name: 'Decline' }).click();
    await expect(page.getByRole('heading', { name: /Decline Nike/ })).toBeVisible();
    await page.getByRole('button', { name: 'Decline request' }).click();
    await expect(page.getByText(/Request declined · Nike has been notified/)).toBeVisible();
    await expect(needsCount(page)).toHaveText('1');
    await shot(page, 'requests-07-brand-declined');
    await page.getByRole('status').getByRole('button', { name: 'Undo' }).click();
    await expect(needsCount(page)).toHaveText('2');
  });

  test('accept moves the request to Upcoming (fan and brand)', async ({ page }) => {
    await reachBookingsHome(page);
    const upcomingCount = page.locator('section[aria-labelledby=upc] .count');
    await expect(upcomingCount).toHaveText('3');
    await requestCards(page).first().getByRole('button', { name: 'Accept' }).click();
    await expect(page.getByText(/Request accepted · Priya’s call is booked/)).toBeVisible();
    await expect(upcomingCount).toHaveText('4');
    await expect(page.locator('.up-row', { hasText: 'Priya Sharma' })).toBeVisible();
    await shot(page, 'requests-08-accepted');

    await page.getByRole('tab', { name: 'Brands' }).click();
    await requestCards(page).first().getByRole('button', { name: 'Accept' }).click();
    await expect(upcomingCount).toHaveText('5');
    await expect(page.locator('.up-row', { hasText: 'Nike India' })).toBeVisible();
    await expect(page.getByTestId('card-upcoming')).toContainText('05');
  });

  test('⋯ → Cancel all upcoming calls', async ({ page }) => {
    await reachBookingsHome(page);
    await page.getByRole('button', { name: 'More actions for Kabir Singh' }).click();
    await shot(page, 'requests-09-more-menu');
    await page.getByRole('menuitem', { name: 'Cancel all upcoming calls' }).click();
    await expect(page.getByText(/All upcoming calls cancelled/)).toBeVisible();
    await expect(page.locator('.up-row')).toHaveCount(0);
    await expect(page.getByText('No upcoming calls.')).toBeVisible();
    await shot(page, 'requests-10-cancelled');
    await page.getByRole('status').getByRole('button', { name: 'Undo' }).click();
    await expect(page.locator('.up-row')).toHaveCount(3);
  });

  test('Schedule a brand call adds an upcoming call', async ({ page }) => {
    await reachBookingsHome(page);
    await page.getByRole('button', { name: 'Schedule a brand call' }).click();
    const dlg = page.getByRole('dialog', { name: 'Schedule a brand call' });
    await expect(dlg).toBeVisible();
    await shot(page, 'requests-11-schedule-modal');
    // validation
    await dlg.getByRole('button', { name: 'Schedule call' }).click();
    await expect(dlg.getByText('Enter the brand name')).toBeVisible();
    await dlg.getByLabel('Brand name').fill('Lenskart');
    await dlg.getByLabel('Date').fill('2026-10-12');
    await dlg.getByLabel('Time').fill('15:00');
    await dlg.getByRole('radio', { name: 'Voice' }).click();
    await dlg.getByRole('radio', { name: '15 min' }).click();
    await dlg.getByRole('button', { name: 'Schedule call' }).click();
    await expect(page.getByText(/Call scheduled · Lenskart/)).toBeVisible();
    const row = page.locator('.up-row', { hasText: 'Lenskart' });
    await expect(row).toBeVisible();
    await expect(row).toContainText('3:00 – 3:15 PM');
    await expect(row).toContainText('Voice');
    await expect(page.locator('section[aria-labelledby=upc] .count')).toHaveText('4');
    await shot(page, 'requests-12-call-scheduled');

    // cancel path
    await page.getByRole('button', { name: 'Schedule a brand call' }).click();
    await page.getByRole('button', { name: 'Cancel' }).click();
    await expect(page.getByRole('dialog')).toHaveCount(0);
  });

  test('call notification → Open lobby → Join call', async ({ page }) => {
    await reachBookingsHome(page);
    await expect(page.getByRole('button', { name: 'Opens at 3:50 PM' })).toBeVisible();
    await shot(page, 'call-01-next-scheduled');
    const notif = page.getByRole('alertdialog', { name: 'Upcoming call' });
    await expect(notif).toBeVisible({ timeout: 20_000 });
    await shot(page, 'call-02-notification');
    await notif.getByRole('button', { name: 'Open lobby' }).click();
    await expect(page.locator('.next-card').getByRole('button', { name: 'Join call' })).toBeVisible();
    await shot(page, 'call-03-join-call');
    // goes live ~25s later
    await expect(page.locator('.next-card').getByRole('button', { name: 'Join now' })).toBeVisible({ timeout: 40_000 });
    await shot(page, 'call-04-live');
  });
});

// ───────────────────────────── Mobile ─────────────────────────────
test.describe('Mobile 390×844', () => {
  test.use({ viewport: { width: 390, height: 844 } });

  const noHScroll = async (page, name) => {
    const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(over, `horizontal overflow on ${name}`).toBeLessThanOrEqual(0);
  };

  test('auth pages have no horizontal scroll', async ({ page }) => {
    await page.goto('/signin'); await noHScroll(page, 'signin'); await shot(page, 'mobile-01-signin');
    await page.getByRole('button', { name: 'Use Mobile Number' }).click();
    await page.getByLabel('Mobile number').fill('9876543210');
    await page.getByRole('button', { name: 'Send Code' }).click();
    await noHScroll(page, 'verify'); await shot(page, 'mobile-02-verify');
    await page.goto('/signin');
    await page.getByRole('button', { name: 'Use Email' }).click();
    await page.getByLabel('Email').fill('new2@example.com');
    await page.getByRole('button', { name: 'Continue with Email' }).click();
    await noHScroll(page, 'create-password');
    await page.getByLabel('New password').fill('Str0ng!pass');
    await page.getByRole('button', { name: 'Create Account' }).click();
    await noHScroll(page, 'profile'); await shot(page, 'mobile-03-profile');
    await page.getByLabel('First Name').fill('A');
    await page.getByLabel('Last Name').fill('B');
    await page.getByLabel('Username').fill('abcd');
    await page.locator('input[type=file]').setInputFiles({ name: 'me.png', mimeType: 'image/png', buffer: PNG });
    await noHScroll(page, 'crop'); await shot(page, 'mobile-04-crop');
    await page.getByRole('button', { name: 'Save Photo' }).click();
    await page.getByRole('button', { name: 'Continue' }).click();
    await expect(page).toHaveURL(/website/);
    await noHScroll(page, 'website'); await shot(page, 'mobile-05-website');
  });

  test('drawer opens; dashboard pages have no horizontal scroll', async ({ page }) => {
    await login(page);
    await noHScroll(page, 'bookings intro'); await shot(page, 'mobile-06-bookings-intro');
    await page.getByRole('button', { name: 'Open menu' }).click();
    await expect(page.getByRole('complementary', { name: 'Main navigation' })).toBeInViewport();
    await shot(page, 'mobile-07-drawer');
    await page.locator('.sb-backdrop').click({ position: { x: 380, y: 400 } });

    await page.getByRole('button', { name: /Set up bookings/ }).click();
    await noHScroll(page, 'availability'); await shot(page, 'mobile-08-availability');
    await page.getByRole('checkbox', { name: 'Sunday available' }).click();
    await page.getByRole('button', { name: 'Save availability' }).click();
    await expect(page.getByRole('heading', { name: 'Bookings' })).toBeVisible({ timeout: 8000 });
    await noHScroll(page, 'bookings home'); await shot(page, 'mobile-09-bookings-home');
    await page.getByRole('tab', { name: 'Brands' }).click();
    await noHScroll(page, 'bookings brands'); await shot(page, 'mobile-10-bookings-brands');
    await page.getByRole('button', { name: 'Schedule a brand call' }).click();
    await noHScroll(page, 'schedule modal'); await shot(page, 'mobile-11-schedule-modal');
    await page.getByRole('button', { name: 'Cancel' }).click();
    await page.goto('/home');
    await noHScroll(page, 'home'); await shot(page, 'mobile-12-home');
  });
});
