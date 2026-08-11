# WattSipper Kitchen Planner — Project Memory

A handoff / context document describing what this project is, how it's built, the
key decisions, and the gotchas we hit. Read this first before making changes.

## What it is

A fun, Sims-style 3D kitchen layout designer that promotes the **WattSipper 120V
induction ranges** (https://www.wattsipper.com/products). Users drop pieces into a
room, drag them around, configure the range, and see a "Why 120V?" savings pitch.

There are **two deliverables**:

1. **`WattSipper-Kitchen-Planner.html`** — the showcase. A single self-contained
   HTML file (~10 MB) with the real WattSipper GLB models embedded as base64. Open
   it by double-clicking; no install needed. This is what we demo to stakeholders.
2. **`kitchen-planner/`** — a Vite + React + three.js project (@react-three/fiber +
   drei + zustand) that loads the same GLB models from `public/models/`. This is the
   maintainable codebase for a production app. Run with `npm install && npm run dev`.

There is also `kitchen-planner-preview.html` — an older stylized (no-GLB) inline
preview, kept for reference.

## The real models

Two GLB files were provided by the brand and live in `kitchen-planner/public/models/`:

- `TEM605BW.glb` — native width ~0.61 m (**24"** unit). Meshes: `Object159`,
  `Object161`, `Plane124`.
- `TEM205BW.glb` — native width ~0.76 m (**30"** unit). Meshes: `Object150/154/156/158`,
  `Plane070`.

Both are textured, each has one baked **oven-door animation** clip, and a root node
scaled 0.01 (cm → m).

### ⚠️ CRITICAL GOTCHA: "Plane*" meshes are the stove BODY
The mesh named `Plane124` / `Plane070` is the **main appliance body**, NOT a studio
backdrop. An early version hid any mesh matching `/plane/i`, which deleted the whole
body and left only the thin door panel (the "thin slab" bug). **Never hide meshes by
name.** We fit/scale using the FULL model bounding box.

### Auto-fit
On load we compute the full `Box3`, then uniformly scale so the model's width equals
the selected size (20/24/30"), center it on X/Z, and rest it on the floor (y=0). This
means the source model's native size doesn't matter — the size selector normalizes it.

## How the embedded HTML is built

Do **not** hand-edit `WattSipper-Kitchen-Planner.html` directly (the base64 blobs make
it unwieldy). Instead:

1. Edit **`_build/template.html`** (same file, but with `__B64_605__` / `__B64_205__`
   placeholders instead of the model data).
2. Re-inject the models with this Node one-liner (run from the repo root, with the GLBs
   available — they're in `kitchen-planner/public/models/`):

```js
const fs=require('fs');
let html=fs.readFileSync('_build/template.html','utf8');
html=html
  .replace('__B64_605__', fs.readFileSync('kitchen-planner/public/models/TEM605BW.glb').toString('base64'))
  .replace('__B64_205__', fs.readFileSync('kitchen-planner/public/models/TEM205BW.glb').toString('base64'));
fs.writeFileSync('WattSipper-Kitchen-Planner.html', html);
```

### Libraries (CDN, loaded at runtime by the browser)
- three.js r128 — cdnjs
- GLTFLoader + RoomEnvironment (three r128 examples/js) — jsDelivr
  (cdnjs does not ship the examples for r128). These attach to global `THREE`.
The file is "self-contained" in that the **models** are embedded; the three.js libs
load from CDN, so opening it needs internet.

## Rendering / look
- `ACESFilmicToneMapping`, sRGB output, `physicallyCorrectLights`, PCF soft shadows.
- `PMREMGenerator.fromScene(new THREE.RoomEnvironment())` gives realistic stainless
  reflections with no network HDR.
- Transparent canvas over a CSS gradient; a window, plank floor, baseboards, and a
  potted plant add warmth.
- ⚠️ **Z-fighting fix:** the window glass pane and its frame must be at clearly
  different depths or they flicker. Frame at `-ROOM.depth/2+0.07`, pane at `+0.10`,
  pane slightly smaller than the frame opening.

## Interaction model (embedded HTML)
- **Custom orbit camera** with inertia (spherical coords, smoothed toward `tgt`).
- **Drag to place:** raycast against the floor plane; clamp to room; resolve collisions.
- **Collision** (`resolveCollision` / `clampAxis`): axis-aligned, rotation-aware
  footprints; "move-and-slide" so pieces butt up to neighbors instead of overlapping.
  Upper cabinets are wall-mounted and excluded from collision. New items call
  `findFree` to avoid spawning inside another piece.
- **Contextual toolbar** (`#ctxbar`) floats above the selected piece (projected from 3D),
  with Rotate / Duplicate / Oven / Delete.
- **Keyboard:** R rotate, D duplicate, O oven, Delete remove, Esc deselect, arrows nudge,
  G grid-snap, Ctrl/Cmd+Z undo (snapshot stack).
- **Tools:** grid-snap toggle, reset camera, undo, Snapshot (PNG export), Clear, view
  toggle (3D / Top-Down).

## Range configurator
- **Model:** WattSipper Pro (`tem605`) / WattSipper Classic (`tem205`).
- **Size:** 20" / 24" / 30" (rescales the model width).
- **Oven door:** toggles the baked GLB animation via `AnimationMixer`.
- **Savings card:** illustrative annual $ savings vs gas with an hours/day slider.
  ⚠️ These numbers are **placeholder marketing figures** — swap in WattSipper's official
  efficiency/cost data before publishing.

## Branding
- Top-bar logo uses the real site asset:
  `https://www.wattsipper.com/assets/WattsipperAlt-Ct9drQlC.svg`, with a ⚡ fallback.

## Vite app structure (`kitchen-planner/src/`)
- `data.js` — catalog, sizes, finishes, models, copy
- `store.js` — zustand state (items, selection, room, range opts)
- `components/Scene.jsx` — canvas, lights, env, room, drag interactions
- `components/RangeModel.jsx` — loads + auto-fits the real GLB (same Plane-is-body fix)
- `components/Range.jsx` — stylized primitive range (fallback / "Stylized" mode)
- `components/Furniture.jsx` — cabinets, counters, sink, fridge, etc.
- `components/Catalog.jsx`, `Inspector.jsx`, `TopBar.jsx` — UI
> Note: the contextual toolbar, keyboard shortcuts, undo, and collision currently live
> only in the embedded HTML. Porting them into the React app is a known TODO.

## Game design layer (Miyamoto pass — embedded HTML only)

Applied Shigeru Miyamoto's principles across iterative passes:

- **Core verb feels good**: pick-up lifts the piece (spring, +0.13 m) with a slight
  drag tilt; drop bounces with squash-and-stretch; rotation eases (never snaps);
  new pieces pop-in (scale 0.6→1 spring). All springs in `updFeel` (per-item
  `it.feel` state); verified stable at 60fps and 20fps (dt capped at 0.05).
- **Juice**: synthesized WebAudio SFX, zero assets (`SFX` map: pop/thunk/click/
  poof/whoosh/add/boing/ding/shutter/star). Sounds gated until first user gesture
  (`interacted` flag) and by the mute button. Particle bursts via pooled
  THREE.Points (`burst`, cap 60 systems): gold sparkle on add, dust on drop,
  gray poof on delete, rising steam while an oven is open + warm PointLight glow.
- **Goals (kishōtenketsu)**: live 3-star kitchen score (`evalKitchen`) — range
  (+2), sink/fridge (+1 each), real work-triangle rule 1–3.2 m (+1.5), counter
  adjacent to range (+1), storage/seating/greenery (+0.5 each). Stars at 2/4.5/7
  of 8. Seed layout intentionally starts at 2★ with the triangle as the visible
  next goal. Starbar always shows the single highest-value tip.
- **Rewards**: achievements (Plugged In, Chef's Triangle, Grand Opening,
  Interior Designer, Shutterbug, Full House, Dream Kitchen) as gold toasts that
  LOCK the toast channel for 1.8 s (generic toasts yield — don't break this).
  DOM confetti + star-arpeggio at first 3★.
- **Teach through play**: `coach` — one contextual hint at a time
  (drag→rotate→build→stars), advances on the matching action, skips ahead if the
  player does things out of order, then reveals the shortcut legend.
- **Toy-like poke**: clicking an already-selected piece wobbles it (boing).

Gotchas for future edits:
- Never set `group.position.y`, `group.rotation.y/z`, or `group.scale` directly
  on items — `updFeel` owns them every frame. Set `it.rot` (accumulating, NOT
  modulo — the ease needs continuity) and `it.feel` targets instead.
- `positionGroup`/`placeAt` set x/z only.
- Rotating in a tight space can overlap neighbors until the next drag
  (rotation doesn't collision-resolve) — known, acceptable.
- Floor/wall choices and slider are not in the undo stack (by design).

## Known TODO / next steps
- Port collision + contextual toolbar + shortcuts + undo into the React app.
- Replace placeholder savings numbers with official WattSipper figures.
- Optional: save/share a layout (URL or file) so stakeholders can pass designs around.
- Optional: wire the oven animation in the React app (drei `Clone` drops animations;
  parse per-instance like the HTML does).
- Confirm GLB front-facing axis; if a model faces the wall, Rotate fixes it.

## Build/verify notes
- This environment **blocks the npm registry** (403), so `npm install`/`npm run build`
  can't run here — verification was static (node --check + bracket balance + logic sims).
  Run the Vite app locally to do a real build.
- Git can't run inside the mounted workspace from the sandbox (it can't delete its temp
  objects), so the repo was committed in a scratch dir and exported.
