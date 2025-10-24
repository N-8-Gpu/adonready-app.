import { getInventory } from "../../lib/db";
import { Badge } from "../../components/Badge";

export default function LandlordPage() {
  const inventory = getInventory();
  return (
    <section className="space-y-4">
      <header>
        <h2 className="text-lg font-semibold">Landlord overview</h2>
        <p className="text-sm text-gray-600">
          Prioritize maintenance actions across your portfolio.
        </p>
      </header>
      <ul className="space-y-3">
        {inventory.map((record) => (
          <li
            key={record.id}
            className="flex items-center justify-between rounded border border-gray-200 bg-white p-4 shadow-sm"
          >
            <div>
              <p className="text-base font-medium">{record.building}</p>
              <p className="text-sm text-gray-500">{record.count} outstanding tasks</p>
            </div>
            <Badge status={record.status} />
          </li>
        ))}
      </ul>
    </section>
  );
}
