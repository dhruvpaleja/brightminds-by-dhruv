import "./globals.css";

export const metadata = {
  title: "99brightminds: a Next.js server-features demo for the Full-Stack and Frontend roles (concept by Dhruv Paleja)",
  description: "A small Next.js App Router app with server actions, a route handler, server-rendered data and an HMAC-signed server session. Unsolicited concept by Dhruv Paleja, not affiliated with 99brightminds.",
  robots: { index: false, follow: false },
  openGraph: { title: "Saw you're hiring a Next.js full-stack engineer in India. So I built the server side too.", description: "Server actions, a route handler, SSR and a signed session, live and with the source open." },
};

export default function RootLayout({ children }) {
  return (<html lang="en"><body>{children}</body></html>);
}
