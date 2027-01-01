# Customize APEX

Copy this `Source-Code/` folder for each client. Paths below are relative to it.

The data files keep the Business Website master's names (`gym`, `facilities`, `gallery` and so on) so content can move between designs. Here, `facilities` means services and `gallery` means builds.

| Edit for each client | What belongs there |
| --- | --- |
| `src/config/gym.js` | Studio ID, name, logo, slogan, description, introduction, location, address, timezone, hero photo, contacts, inquiry text, section titles and section visibility |
| `src/config/theme.js` | Colours and fonts |
| `src/data/facilities.js` | Services |
| `src/data/gallery.js` | Featured builds |
| `src/data/approach.js` | Workshop process statement, photo and steps |
| `src/data/highlights.js` | "Why choose" reasons and background photo |
| `src/data/schedule.js` | Opening hours |
| `src/data/offers.js` | Offers (empty for APEX) |
| `src/assets/images/` | Local photos, referenced by file name |
| `public/favicon.svg`, `index.html` | Favicon, page title, description, share tags and font imports |

The layout lives in `src/App.jsx`, `src/components/` and `src/index.css`. Routine changes only need the files in the table, plus the design headings in the locale files listed in section 9.

## Languages (English and Arabic)

The site is bilingual, with a right-to-left Arabic layout. Every visible text value is an object with both languages:

```js
title: { en: 'Example title', ar: 'عنوان المثال' },
```

**The examples below show only the English text to keep them short.** Wherever an example shows `'…'` for a text field (names, titles, descriptions, labels, alt text, inquiry messages), write `{ en: '…', ar: '…' }`. IDs, file names, prices, dates, times and colours stay plain values. The tests fail if either language is missing.

- `languages: { default: 'en', switcher: true }` in `src/config/gym.js` sets the first-visit language and shows or hides the EN / AR button.
- The visitor's choice is saved in the browser under `safhatech:apex-performance:preferences`.
- Interface text (menu, buttons, headings, labels) is in `src/locales/en.json` and `src/locales/ar.json`. Both files must have the same keys. Keep placeholders such as `{name}` in both.
- Arabic uses Alexandria (headings) and IBM Plex Sans Arabic (body), set as `display-ar` and `body-ar` in `src/config/theme.js`. Letter spacing is turned off in Arabic because it breaks joined letters.
- Dates and times use Latin digits in both languages. Arabic prices display as `$45`.
- Outlined headline text (the hero’s first line, the ticker and the footer name) uses a solid muted fill in Arabic, because an outline draws seams where Arabic letters join.

## 1. Identity and hero

```js
id: 'apex-performance',
name: 'APEX',
logo: '',              // or '/logo.svg' placed in public/
slogan: 'Built to\noutperform.',   // \n starts a new line; the first line is drawn in outline
description: 'Performance upgrades, custom builds and studio-grade detailing…',
introduction: 'APEX is a performance and customization studio…',   // the About section
location: 'Beirut, LB',            // shown in the hero eyebrow
address: 'Industrial Zone, Sin El Fil, Lebanon',
hero: { file: 'hero.webp', alt: 'Describe the photo' },
sectionTitles: { facilities: 'Services', gallery: 'Featured builds' },
sections: { facilities: true, schedule: false, offers: false, gallery: true, approach: true, highlights: true },
```

- A blank `logo` shows the name as a wordmark with a red slash.
- `membership` keeps the master's shape, `{ monthlyPrice: null, currency: 'USD' }`. A `null` price means no membership price is shown (this design does not display one).
- Setting a section flag to `false` hides that section and its menu link.
- `schedule: true` turns on the master's day-by-day hours section.
- `offers: true` shows any active entries in `offers.js`.
- The hero photo should be dark, with the car away from the left side, so the white headline stays readable. Use a landscape photo about 1800 px wide.

## 2. Colours and fonts

Colours live in `src/config/theme.js`. The key names come from the master, and `red` is the accent slot.

| Key | APEX value | Used for |
| --- | --- | --- |
| `carbon` | `#101114` deep black | Page background, dark sections |
| `graphite` | `#292C32` | Panels, alternate dark sections |
| `red` | `#E32636` racing red | Buttons, small labels, thin lines, numbers |
| `red-dark` | `#B81B29` | Button hover, red text on the light section |
| `white` | `#FFFFFF` | Headings and main text on dark |
| `muted` | `#AEB4BD` silver | Secondary text on dark |
| `canvas` | `#F2F3F5` | The light workshop process section |
| `ink-muted`, `line`, `paper-line` | | Secondary text and rules |
| `green` | `#3DDC84` | Open-now dot |

- Keep red for accents. Large red areas make the page feel cheap and tire the eye.
- Fonts are Big Shoulders Display (headings) and Archivo (body). Arabic uses Alexandria (headings) and IBM Plex Sans Arabic (body) (`display-ar`, `body-ar`). If you change `display` or `body`, update the Google Fonts link in `index.html` to match.

## 3. Services

Each entry in `facilities.js` needs a unique `id`, `title`, `description`, a `file` in `src/assets/images/` and `alt` text.

```js
{ id: 'wheels', title: 'Wheels & Tyres', description: 'Fitment, alignment and…', file: 'service-wheels.webp', alt: 'Describe the photo' }
```

- **Desktop:** services appear as a numbered list. Hovering, focusing or clicking a title swaps the large preview on the right.
- **Phones:** every service shows its own photo and description.
- **Ticker:** service titles also feed the About ticker and the hero bar.
- **Photos:** about 1000 px wide. Four to six services work best.

## 4. Featured builds

Each entry in `gallery.js` needs `id`, `file` and `alt`. The other fields are optional:

```js
{
  id: 'obsidian', file: 'project-obsidian.webp', alt: 'Describe the photo',
  title: 'Project Obsidian', type: 'Performance', location: 'Beirut', year: 2025,
  description: 'Full intake and exhaust upgrade…',
}
```

- **Filters:** they are built from the `type` values, and appear only when there are at least two types.
- **Detail dialog:** clicking a build opens it, and Previous/Next stay inside the current filter. A build without a `title` shows its photo only.
- **Layout:** on desktop the grid repeats a pattern of six: two builds (wide and narrow), then three equal builds, then one full-width build. Six builds fill the pattern exactly. Use landscape photos at least 1400 px wide.
- **Honesty:** use only real builds and photos the client owns or has permission to use. Do not add builds, years, locations or results that did not happen, and do not name a car manufacturer the client has not worked on.

## 5. Workshop process

```js
export const approach = {
  title: 'The workshop process',   // section label
  statement: 'No guesswork…',      // the large heading
  file: 'workshop.webp', alt: 'Describe the photo',   // optional
  steps: [{ id: 'consult', title: 'Consultation', description: '…' }],
};
```

Set `sections.approach: false` or empty `steps` to hide the section. Four steps fill one row on desktop.

## 6. Why choose APEX

`src/data/highlights.js` is an optional addition approved for APEX:

```js
export const highlights = {
  title: 'Why choose APEX',
  file: 'about.webp', alt: 'Describe the photo',   // optional darkened background
  items: [{ id: 'diagnose-first', title: 'Diagnose before we modify', description: '…' }],
};
```

- Set `sections.highlights: false` or empty `items` to hide the section.
- Write reasons the client can actually back up. Do not add percentages, "500+ cars", ratings or awards unless the client gives real, verifiable figures. An automated test rejects number claims such as `95%` or `500+` in the demo.

## 7. Opening hours

In `src/data/schedule.js`, index 0 is Sunday and 6 is Saturday. Use `null` for closed days and 24-hour times.

`timezone` in `gym.js` (for example `Asia/Beirut`) drives two things:
- the open/closed status in the hero bar;
- the hours in the Contact section.

```js
const weekday = { opens: '09:00', closes: '19:00', sessions: [] };
export const schedule = [null, weekday, weekday, weekday, weekday, weekday, { opens: '09:00', closes: '15:00', sessions: [] }];
```

`sessions` is the master's list of timed blocks within a day. A workshop can leave it empty.

## 8. Contacts and inquiries

Keep `demo: true` for the portfolio copy. Every "Book a consultation" and "Ask about a similar build" button then opens a preview with a copyable message, and nothing is sent.

For a real client:

1. Set `demo: false`.
2. Enter the verified WhatsApp number with its country code, plus the other links:

   ```js
   contacts: {
     whatsapp: '',   // e.g. '+961 70 000 000' (the client's verified number)
     phone: '',      // public number with country code
     instagram: '',  // full HTTPS profile URL
     directions: '', // full HTTPS Google Maps link
   },
   inquiry: 'Hello APEX, I’d like to book a consultation for my car.',
   ```

3. The visitor still chooses whether to send the WhatsApp draft. Blank contact fields are hidden.
4. Build inquiries start with `Project reference: <title>` so the studio knows which build prompted the message.

The footer sentence "APEX is a fictional studio." appears only while `demo` is `true`.

## 9. Design headings in the locale files

These short lines are part of the design. Their English and Arabic text is in `src/locales/en.json` and `src/locales/ar.json` (they are also editable in the Customization Studio under Interface text). Change both files when the brand changes:

- About: "Every car has *more* to give." (the `<em>` word is shown in red).
- The hero eyebrow "Performance · Customization · Detailing" (the location after it comes from `gym.js`).
- Contact: "Bring us *your car*.", its paragraph, and "Consultations by appointment."
- Button labels "Book a consultation" and "Explore builds".

## 10. Photos

- Save photos as WebP in `src/assets/images/` and keep each under roughly 300 KB:
  - services: about 1000 px wide;
  - builds and background photos: about 1400 px;
  - hero: about 1800 px.
- Dark, moody photos with clean backgrounds suit this design best.
- Write alt text that describes what is in the photo.
- Avoid readable number plates and people's faces unless the client has permission.
- The demo's Unsplash sources are listed in `README.md`.

## 11. Check before handover

1. Run `npm ci`, `npm test`, `npm run lint` and `npm run build`.
2. Run `npm run preview` and check:
   - phone, tablet and desktop widths;
   - the header turning solid on scroll, the mobile menu and the Escape key;
   - the services preview on desktop;
   - each build filter and the detail dialog with Previous/Next;
   - the inquiry preview, or the WhatsApp draft recipient for a live client;
   - the directions link;
   - the page with reduced motion turned on in the operating system.
