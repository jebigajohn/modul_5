# Copilot Instructions for modul_5 To-Do Project

## Project Overview

- This is a Next.js 14+ app (App Router, TypeScript, Tailwind CSS) for a To-Do-List exercise.
- Main logic is in `app/ToDoList.tsx` (client component, all state management, UI, and business logic).
- TypeScript types for todos are in `app/types.ts`.
- The entry point is `app/page.tsx`, which renders the ToDoList.
- Styling is handled with Tailwind CSS via `app/globals.css` and utility classes in components.

## Data Flow & State

- All to-do state is managed in the `ToDoList` component using React hooks (`useState`, `useEffect`).
- No backend or API: all data is in-memory (ephemeral, resets on reload).
- Each todo has: `id`, `description`, `createdAt`, `status` ("offen" | "erledigt").
- Urgency: Todos open >1min are visually highlighted (see `isUrgent` helper in `ToDoList.tsx`).

## Developer Workflows

- Start dev server: `npm run dev`
- No custom build/test scripts beyond Next.js defaults.
- All code is TypeScript; type errors will break the build.
- For Tailwind changes, restart dev server if classes are not picked up.

## Conventions & Patterns

- Use only client components for anything with React state/hooks (add `"use client";` at the top).
- Keep all business logic and UI in `ToDoList.tsx` unless refactoring for stretch goals.
- Accessibility: Use semantic HTML, labels, ARIA attributes, and keyboard navigation (see ToDoList for examples).
- Use Tailwind utility classes for all styling; avoid inline styles or CSS modules.
- Use `crypto.randomUUID()` for unique todo IDs.
- All dates are JS `Date` objects, rendered with `toLocaleString()`.

## Key Files

- `app/ToDoList.tsx` — main component, state, UI, logic
- `app/types.ts` — TypeScript types for todos
- `app/page.tsx` — Next.js entry, renders ToDoList
- `app/globals.css` — Tailwind base styles
- `checklist.md` — project step checklist

## Example Patterns

- To add a new todo:
  ```ts
  setTodos([
    ...todos,
    {
      id: crypto.randomUUID(),
      description,
      createdAt: new Date(),
      status: 'offen',
    },
  ])
  ```
- To mark as urgent:
  ```ts
  isUrgent(todo) // returns true if open > 1min
  ```

## External Integrations

- None: No API, DB, or external services used.

---

For new features, follow the patterns in `ToDoList.tsx` and keep all state/UI logic in client components.
