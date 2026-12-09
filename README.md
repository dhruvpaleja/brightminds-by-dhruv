# brightminds-by-dhruv

A small Next.js App Router demo made for 99brightminds' Full-Stack and Frontend (React/Next.js) roles. It is an unsolicited concept by Dhruv Paleja and is not affiliated with 99brightminds.

- `app/page.jsx`: async server component, rendered on every request
- `app/actions.js`: server actions that move tasks and reset the board
- `app/api/board/route.js`: route handler that returns the session board as JSON
- `lib/session.js`: httpOnly cookie session signed with HMAC-SHA256, checked with a timing-safe compare

Run it with `npm install && npm run dev`. All data is made up.
