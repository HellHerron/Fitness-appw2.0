# Workout Recorder (Web)

A local-first workout logging web app built with **React + TypeScript + Vite**, using **IndexedDB (Dexie)** for offline storage.

## Features (MVP)
- Start workouts from templates (seeded with Push/Pull/Legs)
- Fast set logging (weight/reps/RPE)
- **Copy last** sets for an exercise
- Low Energy Day toggle (auto-reduces planned sets)
- Weekly volume chart + recent workouts list

## Run locally
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
npm run preview
```

## Data
All data is stored locally in your browser (IndexedDB). No accounts required.

## Next ideas
- Exercise library CRUD + search
- Exercise detail page: history table + e1RM chart
- JSON export/import
- PWA install
