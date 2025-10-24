import { getResults } from "../../lib/db";
import { getSession, hasFeature } from "../../lib/auth";
import { MapHeatmap } from "../../components/MapHeatmap";

export default function MapPage() {
  const session = getSession();
  if (!hasFeature(session, "heatmap")) {
    return (
      <p className="rounded border border-yellow-300 bg-yellow-50 p-4 text-yellow-800">
        Heatmap access is disabled for your role.
      </p>
    );
  }
  const results = getResults();
  return (
    <section className="space-y-4">
      <header>
        <h2 className="text-lg font-semibold">Community heatmap</h2>
        <p className="text-sm text-gray-600">Live signal intensity by location.</p>
      </header>
      <MapHeatmap points={results} />
      <div className="flex items-center gap-4 text-sm text-gray-600" role="list">
        <span role="listitem" className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-red-500" aria-hidden="true" /> High risk
        </span>
        <span role="listitem" className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-green-500" aria-hidden="true" /> Low risk
        </span>
      </div>
    </section>
  );
}
