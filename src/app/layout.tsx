import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "./providers";
import { ensureSeeded } from "../lib/seed";
import { getSession } from "../lib/auth";
import { RouteList } from "../components/RouteList";
import { getRoutes } from "../lib/db";

export const metadata: Metadata = {
  title: "Adonready",
  description: "Adonready safety coordination portal"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const seedMeta = ensureSeeded();
  const session = getSession();
  const routes = getRoutes();

  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-50 text-gray-900">
        <Providers session={session} signalScore={seedMeta.signalScore}>
          <header className="mx-auto flex max-w-5xl items-center justify-between px-6 py-8">
            <div>
              <h1 className="text-2xl font-bold">Adonready</h1>
              <p className="text-sm text-gray-600">
                Coordinating safer buildings through community insight
              </p>
            </div>
          </header>
          <main className="mx-auto max-w-5xl px-6">{children}</main>
          <aside className="mx-auto max-w-5xl px-6">
            <RouteList routes={routes} />
          </aside>
          <footer className="mx-auto max-w-5xl px-6 pb-10 text-sm text-gray-500">
            Built with care for resilient housing networks.
          </footer>
        </Providers>
      </body>
    </html>
  );
}
