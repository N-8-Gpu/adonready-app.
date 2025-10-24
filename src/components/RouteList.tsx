"use client";

import { Route } from "../lib/db";
import { useLocaleStore } from "../stores/useLocaleStore";
import { Badge } from "./Badge";

interface RouteListProps {
  routes: Route[];
}

export function RouteList({ routes }: RouteListProps) {
  const t = useLocaleStore((state) => state.t);
  return (
    <section aria-labelledby="routes-heading" className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 id="routes-heading" className="text-lg font-semibold">
          {t("routes", "heading")}
        </h2>
        <Badge status={routes.length ? "open" : "closed"} />
      </div>
      {routes.length === 0 ? (
        <p className="text-sm text-gray-500">{t("routes", "empty")}</p>
      ) : (
        <ul className="space-y-3">
          {routes.map((route) => (
            <li key={route.id} className="rounded border border-gray-200 p-4 shadow-sm">
              <h3 className="text-base font-medium">{route.name}</h3>
              <p className="text-sm text-gray-600">
                {route.stops} stops · {new Date(route.updatedAt).toLocaleString()}
              </p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
