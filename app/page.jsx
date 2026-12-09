import { readSession, hydrate, COLUMNS } from "../lib/session";
import { moveTask, resetBoard } from "./actions";

export const dynamic = "force-dynamic";

const SRC = "https://github.com/dhruvpaleja/brightminds-by-dhruv/blob/main";
const MAIL = "mailto:dhruvpaleja19@gmail.com?subject=99brightminds%20Full-Stack%20(India%20remote)";
const FS = "https://apply.workable.com/99brightminds/j/AC011E7D91/";
const FE = "https://apply.workable.com/99brightminds/j/2316CE2EEF/";

const CITIES = [["Amman", "Asia/Amman"], ["Cairo", "Africa/Cairo"], ["Dubai (client)", "Asia/Dubai"], ["Mumbai", "Asia/Kolkata"]];
const clock = (tz, d) => new Intl.DateTimeFormat("en-GB", { timeZone: tz, hour: "2-digit", minute: "2-digit" }).format(d);

export default async function Page() {
  // Server-side data fetching: the session is read and the board is built on the server for every request.
  const s = await readSession();
  const tasks = hydrate(s.board);
  const now = new Date();

  return (
    <>
      <div className="strip">Concept by Dhruv Paleja · not 99brightminds’ official site</div>
      <div className="wrap">
        <div className="top"><b>Dhruv Paleja</b><a href={MAIL}>dhruvpaleja19@gmail.com</a></div>

        <h1>Saw you’re hiring a Next.js full-stack engineer in India. So I built the server side too.</h1>
        <p className="lede">
          This is a real Next.js App Router app, not a mockup. The board below is rendered on the server, and every button runs a server action. Your board is kept in a signed, httpOnly session cookie, and the same data is served as JSON from a route handler. Move a few tasks, refresh the page, then open <a href="/api/board">/api/board</a>.
        </p>

        <div className="meta">
          <span>Rendered on the server at <b>{clock("Asia/Kolkata", now)} IST</b></span>
          <span>Session <b>{s.fresh ? "new on this visit" : s.sid}</b></span>
          <span>Moves saved <b>{s.moves}</b></span>
          {CITIES.map(([c, tz]) => <span key={c}>{c} <b>{clock(tz, now)}</b></span>)}
        </div>

        <div className="board">
          {COLUMNS.map((col, ci) => {
            const list = tasks.filter((t) => t.col === ci);
            return (
              <section className="col" key={col} aria-label={col}>
                <h3>{col} <span>{list.length}</span></h3>
                {list.map((t) => (
                  <article className="task" key={t.id}>
                    <p className="id">{t.id}</p>
                    <p>{t.title}</p>
                    <p className="who">{t.who}</p>
                    <div className="moves">
                      <form action={moveTask.bind(null, t.id, -1)}><button disabled={ci === 0} aria-label={`Move ${t.id} back`}>Back</button></form>
                      <form action={moveTask.bind(null, t.id, 1)}><button disabled={ci === COLUMNS.length - 1} aria-label={`Move ${t.id} forward`}>Forward</button></form>
                    </div>
                  </article>
                ))}
              </section>
            );
          })}
        </div>
        <div className="row">
          <span>The board is made-up demo data for a fictional logistics client. No names, emails or text are collected.</span>
          <form action={resetBoard}><button className="reset">Reset my board</button></form>
        </div>

        <section className="map">
          <h2>Your post, line by line</h2>
          <ol>
            <li><p>“Next.js server-side features, including route handlers…”</p><p><a href="/api/board">/api/board</a> is a route handler that returns your session’s board as JSON, with no caching. Source: <a href={`${SRC}/app/api/board/route.js`}><code>app/api/board/route.js</code></a></p></li>
            <li><p>“…server actions…”</p><p>Back and Forward are server actions bound to each task. They update the session and revalidate the page, so there's no client-side state library and no API call to write by hand. <a href={`${SRC}/app/actions.js`}><code>app/actions.js</code></a></p></li>
            <li><p>“…SSR data fetching…”</p><p>The page is an async server component with <code>dynamic = &quot;force-dynamic&quot;</code>. It reads the session and works out the four team clocks on every request, which is why the times above are always current. <a href={`${SRC}/app/page.jsx`}><code>app/page.jsx</code></a></p></li>
            <li><p>“…and server-side session management.”</p><p>The session is an httpOnly, SameSite=Lax cookie signed with HMAC-SHA256 and checked with a timing-safe compare. If someone edits the cookie in the browser, it's simply ignored. <a href={`${SRC}/lib/session.js`}><code>lib/session.js</code></a></p></li>
            <li><p>“Integrating Next.js with separate backend APIs.”</p><p>On a real project the session would hold a token and the actions would call your Node API (Express, Fastify or NestJS). At Soul Yatri I built that kind of NestJS backend, with 157 Prisma models.</p></li>
          </ol>
        </section>

        <section className="two">
          <div>
            <h2>About me</h2>
            <p>I’m Dhruv, 20, from Mumbai. I’ve spent five years with TypeScript, React, Next.js and Node. At Soul Yatri I built the NestJS backend, which has 157 Prisma models, a WhatsApp Business API integration and an MCP server. I’m remote in India, I can work any hours that overlap with Amman, Cairo or the Gulf, and I can join immediately. I haven’t worked with Azure in production yet, and I’m saying so up front.</p>
          </div>
          <div>
            <h2>The roles</h2>
            <p><a href={FS}>Full-Stack Engineer (Node.js + React/Next.js), India remote</a><br /><a href={FE}>Frontend Engineer (React / Next.js), India remote</a></p>
            <a className="cta" href={MAIL}>Email me about either role</a>
            <p>Code: <a href="https://github.com/dhruvpaleja/brightminds-by-dhruv">github.com/dhruvpaleja/brightminds-by-dhruv</a></p>
          </div>
        </section>
      </div>
      <footer><p>Unsolicited concept by Dhruv Paleja, not affiliated with 99brightminds or its clients. The tasks, team names and client are made up. The only thing this app stores is the board state, in a cookie in your own browser.</p></footer>
    </>
  );
}
