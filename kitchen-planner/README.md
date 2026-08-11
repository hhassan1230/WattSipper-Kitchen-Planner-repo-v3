# WattSipper Kitchen Planner

A fun, Sims-style 3D kitchen layout designer that puts a **WattSipper 120V induction
range** at the center of the room. Built with React, Vite and three.js
(via @react-three/fiber + drei).

## Features

- **Build mode** — tap pieces from the catalog (range, cabinets, counters, island,
  sink, fridge, upper cabinets, stools) to drop them into the room.
- **Drag to arrange** — grab any piece and slide it across the floor; it stays
  inside the walls.
- **Real WattSipper 3D models** — the two provided `.glb` models load as the hero
  range and auto-scale to the size you pick.
- **Range configurator** — switch between the real models, choose Realistic or a
  Stylized look, pick a size (20" / 24" / 30"), and try finish colors.
- **Room styling** — swap flooring and wall colors.
- **3D + Top-Down views** for orbiting or planning the layout.
- **120V messaging + CTA** linking to https://www.wattsipper.com/products

## Run it

```bash
npm install
npm run dev      # open the local URL Vite prints
```

Build for production:

```bash
npm run build
npm run preview
```

## Project layout

```
public/models/        # WattSipper GLB models (TEM205BW, TEM605BW)
src/data.js           # catalog, range sizes, finishes, models, copy
src/store.js          # zustand state (items, selection, room)
src/components/
  Scene.jsx           # canvas, lights, room, drag interactions
  RangeModel.jsx      # loads + auto-fits the real GLB range
  Range.jsx           # stylized range built from primitives
  Furniture.jsx       # cabinets, counters, sink, fridge, etc.
  Catalog.jsx         # build-mode palette + room finishes
  Inspector.jsx       # selected-item controls + range configurator
  TopBar.jsx          # brand, view toggle, CTA
```

## Notes

- The energy figures in the "Why 120V?" card are illustrative marketing copy —
  swap in WattSipper's official numbers before publishing.
- The GLB models include a baked oven-door animation; it is not auto-played, but
  the meshes are ready if you want to wire it up.
