# APEX — Automotive Performance & Customization Studio

A one-page Business Website demo for APEX, a fictional automotive performance and customization studio in Sin El Fil, Lebanon. All names, builds, years, locations and descriptions are demonstration content.

It is built on the Safhatech Business Website master (`Products/Gym-Landing-Page`, also used by Iron District and NORTHLINE). It uses the same files, field names and logic, with a new visual design. It also includes the optional additions approved by the founder:

- **Build details on gallery entries:** `title`, `type`, `location`, `year` and `description` (all optional, first added for NORTHLINE).
- **A workshop process section:** `src/data/approach.js` (from NORTHLINE).
- **A "Why choose" section:** `src/data/highlights.js` (new for APEX). It can be turned off with `sections.highlights: false`.

Gallery entries without the new fields still display as plain photos, so content written for the master still works.

## Language

The page is in English and Arabic, like the Business Website master. Arabic uses a right-to-left layout and its own fonts, and the EN / AR button switches language. See the Languages section of the Customization Guide.

## Run locally

From this directory, with Node.js 22 LTS or newer:

```sh
npm ci
npm run dev
```

Before handover, run:

```sh
npm test
npm run lint
npm run build
npm run preview
```

The stack is React, JavaScript, Vite, Tailwind CSS and Lucide React. There is no backend and no environment variables. The static build is written to `dist/`. On Windows, Vite keeps its dependency cache in the system temp folder to avoid a Desktop rename issue.

## What the page includes

- **Header:**
  - transparent over the hero, solid once the page scrolls;
  - the APEX wordmark, section links and a "Book a consultation" button;
  - a mobile menu that closes with Escape.
- **Hero:**
  - a full-screen photo with a slow zoom;
  - the slogan, a short description, "Book a consultation" and "Explore builds";
  - a bar showing the live open/closed status in Beirut time and the four services.
- **About:** the studio's philosophy, plus a scrolling ticker of the services.
- **Services:**
  - desktop: an interactive list where hovering, focusing or clicking a service crossfades the large preview photo and description;
  - phones: each service shows its own photo and description.
- **Featured builds:**
  - a varied grid of six builds with type filters (All builds, Performance, Customization, Detailing);
  - each build opens a detail dialog with the photo, type, location, year and description;
  - the dialog has Previous/Next buttons (arrow keys also work) and "Ask about a similar build".
- **Workshop process:** a statement, a photo and four steps.
- **Why choose APEX:** four concrete reasons over a dark photo. It contains no statistics or ratings.
- **Contact:**
  - a "Bring us your car" call to action;
  - address, opening hours from `src/data/schedule.js` and a Google Maps directions link.
- **Footer:** links, and a note that the studio is fictional.
- **Phones:** a "Book a consultation" bar appears once the hero button has scrolled away.
- **Inquiries:**
  - while `demo: true`, every inquiry opens a preview with a copyable message, and nothing is sent;
  - with `demo: false` and a valid WhatsApp number, the same buttons open a WhatsApp draft.

Animations are short and are switched off for visitors who prefer reduced motion.

The master's weekly schedule and offers sections are kept in the code but turned off in `src/config/gym.js`.

## Folder structure

| Path | Contents |
| --- | --- |
| `src/config/gym.js` | Studio name, slogan, contacts, inquiry text, section titles and visibility |
| `src/config/theme.js` | Colours and fonts |
| `src/data/` | Services (`facilities.js`), builds (`gallery.js`), process (`approach.js`), reasons (`highlights.js`), opening hours (`schedule.js`), offers (empty) |
| `src/assets/images/` | Local WebP photos |
| `src/components/` | Header, service showcase, build dialog, inquiry dialog, schedule and photo components |
| `src/utils/` | Opening hours, offers, WhatsApp and build helpers |
| `tests/` | `gym.test.js` from the master plus `apex.test.js` for the optional fields and demo rules |

See the [Customization Guide](./CUSTOMIZATION_GUIDE.md) for editing each file.

## Deployment

The project is a static Vite site that runs on its own. Its source is in the public repository https://github.com/boAlikoo/safhatech-apex-performance (branch `main`), whose root is this `Source-Code` folder. It is deployed on Vercel at https://safhatech-apex-performance.vercel.app/.

1. To deploy a copy, import that repository into Vercel or another static host.
2. On Vercel (or any static host), use the Vite preset with:
   - install command `npm ci`;
   - build command `npm run build`;
   - output directory `dist`.

   No environment variables are needed.
3. The page has no client-side routes, so no rewrite rules are required.
4. After publishing, add an absolute `og:image` URL in `index.html` if a share image is wanted.
5. Check the live page on a phone.

Publishing and deployment need the founder's approval.

## Photography

All photos come from Unsplash and are used under the [Unsplash License](https://unsplash.com/license), which allows free commercial use without required attribution.

- They were downloaded from Unsplash's image CDN as resized WebP files.
- They illustrate fictional APEX work. They are **not** photos of real APEX or client builds.
- Some photos show recognisable manufacturer badges. The copy describes the cars generically and never claims a named manufacturer's car as APEX work.
- The hero car's rear number plate is visible but blurred by the dark lighting.
- For a real studio, replace all photos with the client's own workshop and build photography.

Unsplash's website blocked automated page requests during this build, so **photographer names could not be retrieved**. If credit is wanted, open each source link in a browser and add the photographer's name before publishing.

| File | Unsplash source |
| --- | --- |
| `hero.webp` | https://images.unsplash.com/photo-1626668893632-6f3a4466d22f |
| `about.webp` (Why choose background) | https://images.unsplash.com/photo-1567808291548-fc3ee04dbcf0 |
| `service-performance.webp` | https://images.unsplash.com/photo-1486262715619-67b85e0b08d3 |
| `service-customization.webp` | https://images.unsplash.com/photo-1514316454349-750a7fd3da3a |
| `service-detailing.webp` | https://images.unsplash.com/photo-1520340356584-f9917d1eea6f |
| `service-enhancement.webp` | https://images.unsplash.com/photo-1550355291-bbee04a92027 |
| `project-obsidian.webp` | https://images.unsplash.com/photo-1580274455191-1c62238fa333 |
| `project-violet.webp` | https://images.unsplash.com/photo-1619405399517-d7fce0f13302 |
| `project-ironside.webp` | https://images.unsplash.com/photo-1566008885218-90abf9200ddb |
| `project-dusk.webp` | https://images.unsplash.com/photo-1580273916550-e323be2ae537 |
| `project-grand-tour.webp` | https://images.unsplash.com/photo-1503376780353-7e6692767b70 |
| `project-graphite.webp` | https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8 |
| `workshop.webp` | https://images.unsplash.com/photo-1615906655593-ad0386982a0f |

Fonts (Big Shoulders Display and Archivo) load from Google Fonts under the SIL Open Font License.

The design brief is in `../Design-References/DESIGN_BRIEF.md` and is not part of the app.
