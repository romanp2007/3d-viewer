# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev       # Start Vite dev server (accessible on local network via 0.0.0.0)
npm run build     # TypeScript check + production build
npm run lint      # ESLint on all TS/TSX files
npm run preview   # Preview the production build locally
```

No test framework is configured yet (no Vitest/Jest).

## Architecture

Interactive 3D chair configurator built with React + TypeScript + Three.js. Users pick colors, materials, and options; changes animate in real-time in the 3D scene.

**Stack:** React 19, Three.js 0.183, React Three Fiber 9, React Three Drei 10, Zustand 5, Vite 8.

### Data flow

```
ConfigPanel (UI) → Zustand store actions → 3D components re-read store → useFrame() animates changes
```

All shared state lives in `src/store/useConfigStore.ts` (Zustand). Components never hold config state locally. 3D material/geometry updates happen imperatively inside `useFrame()` using `MathUtils.lerp()` for smooth ~80ms transitions — not React state or spring libraries.

### Key directories

- `src/components/scene/` — Three.js/R3F components: `SceneCanvas` (Canvas wrapper + camera), `ChairPlaceholder` (procedural geometry, optimized), `ChairModel` (GLB loader, Suspense-wrapped), `Lighting`, `Floor`, `ScreenshotCapture`
- `src/components/ui/` — React UI sidebar components: `ConfigPanel`, `ColorPicker`, `MaterialSelector`, `LegStyleSelector`, `ToggleOption`
- `src/store/useConfigStore.ts` — single Zustand store with all chair state and actions
- `src/types/config.ts` — shared TypeScript types (`ConfigState`, `ConfigActions`, `ConfigStore`)

### ChairPlaceholder optimizations (follow these patterns for new scene objects)

- Materials created once with `useMemo` and mutated in place — never recreated per frame
- Four chair legs use Three.js `Instances` (one draw call)
- Animations (armrests, back height, fade-in) done via `scale` lerp in `useFrame()`, not React state
- GPU resources (geometries, materials) disposed in cleanup function returned from `useEffect`

### Screenshot export

`ScreenshotCapture` holds a ref to the R3F canvas and exposes it upward. `App.tsx` orchestrates passing the ref to the UI button that triggers download.

## TypeScript

Strict mode is on (`noUnusedLocals`, `noUnusedParameters`, `noImplicitAny`). No `any` types. ESLint uses flat config (ESLint 9 format in `eslint.config.js`).

## Build notes

Vite splits output into three chunks: `three-vendor` (~1.5 MB, Three.js), `react-vendor`, and the main bundle. The 1.5 MB chunk warning is expected and suppressed in `vite.config.ts`.
