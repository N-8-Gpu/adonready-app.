import { getResults, getInventory } from "../lib/db";
import { getSession } from "../lib/auth";
import { ResultForm } from "../components/ResultForm";
import { Badge } from "../components/Badge";
import { CertificateButton } from "../components/CertificateButton";
import { InventoryTable } from "../components/InventoryTable";

export default function HomePage() {
  const results = getResults();
  const inventory = getInventory();
  const session = getSession();

  return (
    <div className="space-y-12">
      <section className="grid gap-6 lg:grid-cols-2">
        <div className="rounded border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold">Log a community signal</h2>
          <ResultForm />
        </div>
        <div className="rounded border border-gray-200 bg-white p-6 shadow-sm">
          <InventoryTable inventory={inventory} />
        </div>
      </section>
      <section className="space-y-4">
        <h2 className="text-lg font-semibold">Recent reports</h2>
        <ul className="space-y-3">
          {results.map((result) => (
            <li
              key={result.id}
              className="flex flex-col gap-2 rounded border border-gray-200 bg-white p-4 shadow-sm lg:flex-row lg:items-center lg:justify-between"
            >
              <div>
                <h3 className="text-base font-medium">{result.description}</h3>
                <p className="text-sm text-gray-500">{result.location}</p>
              </div>
              <div className="flex items-center gap-3">
                <Badge status={result.status} />
                {session.featureFlags.certificate ? (
                  <CertificateButton
                    description={result.description}
                    location={result.location}
                  />
                ) : null}
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
