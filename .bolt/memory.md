# Project memory

## Product intent & audience

- "Everlast Candy War Room" — Next.js 13 app for tracking a Tibia guild war (guild: Everlast).
- Audience: guild members/leaders; features include Candy password login, war dashboard, Candy Awards, Battle Command, Frag Guard, Captain Mode.
- Backend: Supabase (existing production database — treat data as protected).

## Brand personality & voice

- Guild-war "war room" tone: tactical, focused, community-oriented (inferred from feature naming).

## Visual design & UX direction

- Tailwind CSS styling (tailwind config present); no specific design tokens confirmed yet.

## Decisions, constraints & rationale

- Entire source tree (`app/`, `components/`, `lib/`, Supabase functions/migrations) is missing; only config files remain (package.json, tailwind config, middleware). Recovery means rebuild or restore.
- Preferred repair path: user restores via Bolt Version History rather than hand-rebuilding — faster and faithful to original code.
- Bolt lost Supabase connection details; user must reconnect the database from the Supabase panel before any verification work.
- Do not touch user data or run migrations against the production Supabase database; repair should work against the existing backend as-is.
- Phase docs in repo describe feature list and data shapes — consult them when rebuilding.

## Open questions & assumptions

- Has the user restored an earlier version and reconnected Supabase? (Awaiting confirmation.)
- If restore fails: can the app be faithfully rebuilt from phase docs + live database schema alone?
- Exact auth flow ("Candy login") details and role model for Captain Mode not yet verified.