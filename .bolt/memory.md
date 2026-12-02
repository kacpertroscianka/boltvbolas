# Project memory

## Product intent & audience

- "Everlast Candy War Room" — Next.js 13 app for tracking a Tibia guild war (guild: Everlast).
- Audience: guild members/leaders; features include Candy password login, war dashboard, Candy Awards, Battle Command, Frag Guard, Captain Mode.
- Backend: Supabase (existing production database — treat data as protected).

## Brand personality & voice

- Guild-war "war room" tone: tactical, focused, community-oriented (inferred from feature naming).

## Visual design & UX direction

- Dark candy-themed UI (header/footer shell rebuilt in this style); Tailwind CSS styling.
- Home page pattern: war-room overview cards behind a password-gated unlock screen.

## Decisions, constraints & rationale

- Entire original source tree (`app/`, `components/`, `lib/`, Supabase functions/migrations) was missing; only config files remained. Rebuild is in progress.
- Rebuilt so far: unlock screen with server-side password check and signed login sessions (logout + session verification APIs), app shell (dark candy-themed header/footer), home overview page. Build now passes (type-check + production build).
- Still missing: data-driven dashboard pages (deaths, Candy Awards, team rally) — blocked on Supabase connection.
- Bolt lost Supabase connection details; user must reconnect the database from the Supabase panel before building data-driven pages.
- Do not touch user data or run migrations against the production Supabase database; work against the existing backend as-is.
- Phase docs in repo describe feature list and data shapes — consult them when rebuilding remaining features.
- Netlify deploys via `netlify.toml` (`npx next build`, `@netlify/plugin-nextjs`); branch-deploy context confirmed working now that source exists.

## Open questions & assumptions

- Has the user restored an earlier full version via Bolt Version History? (Recommended as fastest path to complete app; still awaiting confirmation.)
- If no restore: will the user reconnect Supabase so remaining pages can be rebuilt against the live schema?
- Exact auth flow ("Candy login") details and role model for Captain Mode not yet verified; rebuilt auth uses server-side password check + signed sessions as a stand-in.