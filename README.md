# Creators.app — Login & Bookings flows

Frontend implementation of the **Creator Registration & Login** and **Bookings** flows from the
[Figma assignment file](https://www.figma.com/design/YdyFaMZAga19l4V4gWkBpF/Assignment?node-id=0-1).
Built with React 19 + Vite + React Router. No UI library: every size, spacing, radius, colour,
shadow and type style is taken from the Figma layer properties.

## Run locally

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in dist/
```

## What works

### Login & onboarding (`/signin`)
| Screen (Figma) | Behaviour |
|---|---|
| 3a Sign in / sign up (email) | Email validation with the error state; **Use Mobile Number** toggle |
| 3a via phone | `+91 98765 43210` auto-formatting, Send Code enabled at 10 digits |
| 3b Existing account → password | Show / hide password, wrong-password error, **Forgot password?** |
| 3b-recovery-1 / 2 | Send reset link → Check your inbox → Resend link / Back to Log In |
| 3c New account → create password | Strength rule (8+ chars, letter, number, symbol) with the error state |
| 3e OTP verification | 6 boxes with auto-advance, paste support, backspace, 30s resend countdown, error state |
| 3f Profile completion | Name + username (taken-username error with clickable suggestions), photo upload with PNG/JPG and 5 MB checks, "photo required" error |
| 3f Crop photo | Drag to position, zoom slider / scroll wheel, real canvas crop; "Upload failed" state if the image can't be read |
| 3g Your website | Live preview of the creator site; colour and font pickers restyle it instantly |

**Demo rules:** `aanya@example.com` is an existing account (any password of 8+ characters logs in).
Any other email creates a new account. Any OTP works except `000000`, which shows the error state.
Taken usernames: `aanya`, `maya`, `admin`, `creator`. Google / Apple buttons simulate OAuth and go to profile setup.

### Bookings (`/bookings`)
- **First-time intro** (C0) until availability is saved once
- **Requests**: Accept (moves to Upcoming, with Undo), **Decline** modal with reasons, message (300-char counter) and "send booking link"; refund toast with **Undo** (C32/C36)
- **View details** side panel (C23) with Accept / Decline
- **Upcoming** list with the ⋯ menu → *Cancel all upcoming calls* (C49)
- **Next-call card** states: *Opens at 3:50 PM* → *Join call* (10 min before) → *Live now / Join now* (C48/C50)
- **Call notifications on any dashboard page** (C51/C51b): appears ~8s after sign-in; *Remind me in 5 min* snoozes, *Open lobby* opens the join window, and the call goes live ~25s later (demo timings)

### Availability & pricing (`/bookings/availability`)
- Weekly hours: toggle days, **+ add hours** with start/end time pickers that grey out times already in use (C25), edit/remove a block by clicking it, overlap validation
- **Copy hours** popover with "Same hours" / "Turns it on" states (C26/C26b)
- **Add unavailable days** modal: range calendar, note, warning when booked calls fall on those days (C27); remove existing days off
- Booking rules dropdowns + *Reset to recommended*, timezone picker
- **Save availability** → *Saving…* → success toast (C40/C40b); button is disabled until something changes
- **Unsaved changes** guard when leaving the page (C41) or switching to the Pricing tab (C42); browser reload warning
- Floating booking-link pill with Copy / Open

State is kept in `localStorage`, so the flow survives reloads. Use **account menu → Reset demo data** (bottom of the sidebar) to start over.

## Responsive
The Figma frames are 1440px desktop. The layout matches them at desktop widths and reflows below that:
the right column stacks under the main column below 1180px, the sidebar becomes a slide-in drawer below 1024px,
and cards, rows, OTP boxes and modals adapt down to 360px phones.

## Structure
```
src/
  styles/        tokens.css (Figma variables) · base.css (buttons, chips, modal, toast)
  state/         AppState (context + localStorage) · seed data · time helpers
  components/    Modal · Toast · Logos · useOutside
  features/
    auth/        SignIn · PasswordSteps · VerifyCode · ProfileCompletion · CropPhotoModal · LandingBackdrop
    website/     WebsiteSetup · SitePreview (mini creator site)
    dashboard/   AppShell · Sidebar · Home · CallNotification
    bookings/    BookingsPage · BookingsIntro · RequestPanel · DeclineModal
    availability/ AvailabilityPage · WeeklyHours · UnavailableModal · Dropdown
```

## Notes
- Icons: Phosphor (the set the Figma file uses). Fonts: Geist, Inter, Manrope (+ Figtree, DM Sans, Urbanist for the website font picker) via `@fontsource`.
- Photos in the design (avatars, cover images) are replaced with initials / neutral placeholders.
- The Pricing tab isn't drawn in Figma; it is built with the same card and field styles.
- Deployed as a static SPA; `vercel.json` rewrites all routes to `index.html`.
