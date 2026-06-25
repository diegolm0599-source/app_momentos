# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project status

This repository currently contains only a **design handoff package** — there is no production codebase, package manager, or build/lint/test tooling yet. There are no commands to run because nothing has been scaffolded. The first real task here will likely be choosing a frontend stack (React, Next.js, Vue, etc.) and recreating the design described below.

## Files in this repo

- `README.md` — the full design handoff spec ("Handoff: Momentos de Sebastián"): design tokens (colors, typography, spacing, shadows), per-screen layout specs, the app state shape, the localStorage persistence schema, and the CSS keyframe animations. This is the primary reference for exact visual values.
- `Momentos.dc.html` — a **high-fidelity prototype**, not production code. It's written in a proprietary preview DSL (`<x-dc>`, `<sc-if>`, `<sc-for>`, `{{ }}` bindings, a `DCLogic`-based `Component` class with `state` / `renderVals()`), used only to demo behavior in a design tool. Per the README: **do not copy or deploy this file directly** — recreate it pixel-perfect in whatever production framework is chosen. When the README prose is ambiguous, this file is the source of truth for exact markup, conditional logic, and state transitions (its `Component` class is effectively executable pseudocode for the real implementation).

## The app: "Momentos"

A mobile-first, single-page web app for a child's (Sebastián's) first birthday. Guests leave written wishes; organizers reveal "memories" (recuerdos) throughout the day, like a digital memory book.

### Navigation architecture (no router)
- One root `screen` state — `'welcome' | 'form' | 'album'` — selects which full screen renders. There is no client-side router.
- Inside `album`, a separate `albumTab` state — `'album' | 'deseos' | 'organizador'` — selects the active tab.
- The reveal confirmation is **not** a fourth `screen` value: it's an overlay (`showReveal` + `revealIndex`) rendered inline inside the album view, replacing the tab content area while the sticky header/progress bar/tabs stay mounted above it.
- The entire UI is constrained to a `max-width: 380px` centered container — this is a hard layout boundary, not just a default width.

### Data model
```ts
interface Memory {
  title: string; emoji: string; desc: string
  author: string | null
  revealed: boolean
  unlockTime: string | null   // e.g. "15:00" — display text only, no real time-based auto-unlock
  isSpecial: boolean          // marks the one "gran final" memory (📸), styled differently while locked
  bg: string                  // banner color shown once revealed
}
interface Wish { id: number; name: string; message: string; emoji: string }
```
- 6 memories ship hardcoded in initial state. Memories 1–2 start `revealed: true` for demo purposes only — per the README, a production build should start every memory locked.
- Reveal flow: organizer taps "Revelar" on a locked memory in the Organizador tab → sets `showReveal`/`revealIndex` → confirming sets that memory's `revealed: true` and returns to the Álbum tab. This is currently local-only state; the README flags it as the integration point for a real backend (Supabase, webhooks, etc.) so reveals can sync live across guest devices.
- Form submission only proceeds if both `nombre` and `mensaje` are non-empty after trimming; on success it appends a `Wish` and navigates to Álbum → Deseos tab.

### Persistence
- A single `localStorage` key, `momentos_seb_v1`, read once on mount and rewritten on every state update: `{ revealed: boolean[], wishes: Wish[] }`. The `revealed` array is positional (indexed to the hardcoded memories array), not keyed by id.

### Design reference
Full design tokens (exact colors, font sizes/weights, spacing, radii, shadows, per-screen specs, keyframes) live in `README.md` — consult it directly when implementing rather than relying on summaries.
