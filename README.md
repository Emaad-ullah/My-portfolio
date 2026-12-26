# Emaad Ullah — Full-Stack Web Developer

A single-page MERN portfolio with an interactive illustrated workstation, a responsive viewer for six live projects, and scroll-linked illustrated working principles.

## Run locally

Use Node.js 22.12+ for the client. The full stack also needs MongoDB (local or Atlas).

```sh
npm install
cp server/.env.example server/.env
# Set MONGODB_URI in server/.env to your MongoDB connection string.
npm run seed
npm run dev
```

Frontend: http://localhost:5173. API: http://localhost:4000. For a frontend-only preview, run `npm run dev -w client`; Vite serves the shared projects and services when the local API refuses a connection. These responses have an `X-Portfolio-Source: bundled` header. A running Express server retains its own status codes. This Vite middleware runs during development and preview only. API startup deliberately fails if MongoDB is not configured or reachable.

```sh
npm run build
npm test
```

## Architecture and content

- `client/`: React + Vite, custom CSS, SVG and Canvas 2D. The browser owns scrolling. CSS and JavaScript honor reduced motion.
- `server/`: Express, Mongoose, read-only routes, controllers, schema validation, security headers, CORS, safe JSON errors, graceful shutdown.
- `shared/content.js`: project/service seed data and frontend offline fallback. Edit this file, then rerun `npm run seed`. Seeding validates and upserts by slug; it does not delete unrelated records.
- Projects and services are fetched independently from the API. Failed requests retain local content. Published projects take precedence by slug, and the frontend appends new projects missing from the database until the next seed. Featured services keep their local names and order while using published descriptions and tags when available.

Public API:

| Route | Result |
| --- | --- |
| GET /api/projects | `{ data: [...] }`, sorted by order |
| GET /api/services | `{ data: [...] }`, sorted by order |
| GET /api/health | 200 connected, 503 disconnected |

Content routes return 503 if MongoDB becomes unavailable, 500 for unexpected errors. Unknown routes and public writes return 404. There is intentionally no unauthenticated content-editing endpoint. Mongoose validates required fields, slug formats, HTTPS project links, lengths, and supported cover types during seeding.

## Personalization

The name appears in the header, hero, about section, footer, and `client/index.html`. The contact links share the WhatsApp URL and prefilled message defined in `client/src/data/site.js`.

The project previews in `client/public/images/` are screenshots of the linked sites. For each project’s `cover`, keep a desktop image at `<cover>.webp` (1440 × 900), its smaller `<cover>-small.webp` (720 × 450), and a phone capture at `<cover>-mobile.webp`. The first three slugs are curated in `Projects.jsx`. Other projects follow their published order. Keep the source workstation drawing in `client/src/assets` and the four WebP sizes in `client/public/images`. The responsive preload in `index.html` should match `Workstation.jsx`.

Geist and IBM Plex Mono are self-hosted through Fontsource. The hero imports individual SVGs from Simple Icons.

## Production deployment

Deploy the repository root as one Vercel project. `vercel.json` defines a Vite `client` service and an Express `server` service. Requests under `/api/` go to Express; all other paths go to the client. The browser requests `/api/projects` and `/api/services` on the same origin, so no `VITE_API_URL` or service binding is needed.

Without `MONGODB_URI`, the Vercel entry point serves the published projects and services from `shared/content.js`. The health endpoint reports `source: bundled` in this mode. Set `MONGODB_URI` in the Vercel project environment to enable database reads. Do not put database credentials in client build variables. To test the services together locally, run `vercel dev` from the repository root.

For other hosting providers, build `client/` with `npm run build -w client` and host `client/dist` as static files. Run the Express server from `server/` with a reachable MongoDB database and configure `MONGODB_URI`, `PORT`, `NODE_ENV=production`, and `CLIENT_ORIGIN`. If the API has a different origin, set `VITE_API_URL` before building the client. Use HTTPS.

Sites' Worker runtime does not run a conventional Express/Mongoose server, so this project retains the explicitly requested MERN architecture and is not deployed there.

## Verification

`npm test` checks safe unavailable-database responses, unknown routes and disabled writes, malformed request handling, valid seed documents, and rejected unsafe/missing data. A real MongoDB URI is required to run the seed and verify persistent database reads end to end.

## Frontend structure

```text
client/src/
  main.jsx                  React entry point and single stylesheet import
  App.jsx                   Page composition
  components/               Header, Footer, Toolkit, PrinciplesReel, shared UI
  sections/                 One component per portfolio section
  hooks/                    Content loading and viewport tracking
  services/portfolioApi.js  API requests and response validation
  data/site.js              Navigation, contact URL, toolkit and principles content
  styles/                   Base tokens, navigation, sections, and feature styles
```

The entry point imports `styles/index.css`, which explicitly imports all stylesheets. Feature styles include their own responsive rules. The old monolithic `style.css`, appended override block, and office photograph have been removed. Components own local interaction state; `App` only composes sections and passes API content. Frontend requests validate response shape, time out after eight seconds, and retain independent fallback data.

The hero switches between the tech stack and four services from `shared/content.js`. Selecting a service opens its details. Selecting a technology opens the matching category in the toolkit. The hero uses the tool names in `data/site.js` that have an icon in `Hero.jsx`.

The work index and mobile picker share one selected project. Choose desktop or phone captures, expand the image, and tap to zoom. Arrow keys and horizontal swipes move through the collection at fit size. Escape closes the native dialog. The stack tabs highlight layers of a custom SVG and include an explanation of this site’s content flow.

The vintage monitor renders original pixel art from `client/src/components/workstation/screen.js` on a 96 × 72 canvas. The greeting runs once on load. Hover over the screen to get a wink, or hover or focus a service or tool link to see its preview. Leaving a link resumes the interrupted scene. Click or tap the screen to pause or resume the animation and coffee steam. The workstation pauses offscreen and shows still images for visitors who prefer reduced motion.

The working principles use a curved film strip. `PrinciplesReel.jsx` projects the illustrations in `client/src/assets/principles-film.svg` onto a canvas. Keep the four SVG exposures in the same order as the captions in `data/site.js`. Scrolling through the sticky section moves the film, caption, and progress bar together in either direction. The arrow buttons, arrow keys, horizontal swipes, and mouse drags scroll to the corresponding frame. Short screens and reduced motion use direct frame navigation without a pinned scroll region.

Python is listed under Backend and Supabase under Database.

### Development checks

```sh
npm run format
npm run format:check
npm run build
npm test
npm run preview -w client -- --host 127.0.0.1
```

Use the production preview to verify the bundled CSS and interactive states. The workspace has no separate lint or type-check script. Verify both the local fallback and a configured API when changing the content source.
