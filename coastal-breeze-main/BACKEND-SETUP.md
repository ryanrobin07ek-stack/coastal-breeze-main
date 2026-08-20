# Backend setup — what's built, what's left

## Done
- `supabase/schema.sql` — full schema (rooms, bookings, admins, security_events),
  RLS policies, seed data matching your current placeholder rooms.
  Paste this into Supabase's SQL editor and run it.
- `src/lib/server/supabase.ts` — server-only Supabase client (service role key).
- `src/lib/server/rooms.server.ts` — real `getAvailability()` / `listActiveRooms()`,
  replacing the fake random data in `src/lib/availability.ts`.
- `src/lib/server/bookings.server.ts` — `createBooking()` with server-side price
  calc (never trusts client totals), input sanitizing, race-condition-safe
  overlap check, plus admin-only `adminListBookings()` / `adminUpdateBookingStatus()`.
- `src/lib/server/security-log.ts` — writes to `security_events` table.
- `src/routes/admin/login.tsx` — redirects to Auth0 Universal Login.
- `src/routes/admin/callback.tsx` — exchanges the Auth0 code for tokens,
  **verifies the ID token's signature against Auth0's JWKS** (not just
  trusting whatever comes back), then mints our own signed session cookie.
- `src/routes/admin/logout.tsx` — clears the session cookie.
- `src/lib/server/auth.ts` — `requireAdmin()` reads + verifies that session
  cookie (via `jose`, HS256, 12h expiry) and checks the email against the
  `admins` table. This is now fully wired, not a stub.
- `src/routes/admin/index.tsx` — bookings dashboard (confirm/cancel), loader
  redirects to login if not an admin.

### One thing to verify if the build errors on this part
`getCookie`/`setCookie` are imported from `@tanstack/react-start/server` in
`auth.ts` and `callback.tsx`. That's correct for the TanStack Start version
in this project's `package.json` (1.168.x) — but if you ever upgrade
TanStack Start and the build breaks specifically on those two imports,
check their changelog for where cookie helpers moved to (these APIs shifted
around a few times across Start's pre-1.0 versions).

### Also add to your .env
```
SESSION_SECRET=<32+ char random string, e.g. output of: openssl rand -hex 32>
```
This signs the session cookie — without it, admin login will throw on purpose
rather than silently fail open.
- Favicon replaced with a palm mark, no more Lovable default icon.
- CSRF middleware — already existed in `src/start.ts`, untouched.

## Left for you / next session
1. **Create the Supabase project**, run `supabase/schema.sql`, add your admin
   email(s) at the bottom of that file (or via the table editor).
2. **Create the Auth0 Application** (Regular Web App), set the callback URL to
   `.../admin/callback`, copy domain/client id/secret into `.env`.
3. **Finish `src/lib/server/auth.ts`'s `getSessionEmail()`** — right now it
   throws on purpose (marked TODO) so admin routes fail closed, not open,
   until real session verification is wired in. This is the one piece that
   needs an actual Auth0 session/JWT verification library (`jose` recommended)
   plumbed into `callback.tsx` (setting the cookie) and `auth.ts` (reading it).
4. **Swap `src/lib/availability.ts` usages** in `book.tsx` etc. to call the new
   `getAvailability` / `createBooking` server functions instead of the mock.
5. **Chatbot** — not built yet, next up: floating widget + server function
   proxying an LLM with room data as context, rate-limited.
6. Run `npm install` (adds `@supabase/supabase-js`), fill in `.env` from
   `.env.example`, then `npm run dev`.

## Security checklist status
Already covered: CSRF (existing), server-side price calc, input sanitizing,
overlap race-guard, admin fail-closed pattern, security event log, RLS locking
anon key to insert-only on bookings / read-only on active rooms.

Still to do: rate limiting (password reset N/A since no guest auth; do rate-limit
the chatbot and booking creation at the edge/Netlify), upload type whitelist
(only relevant once you add image uploads for room photos), CORS lockdown once
you know your final domains, account lockout after failed admin logins.
