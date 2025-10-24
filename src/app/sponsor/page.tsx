import { getSession, hasFeature } from "../../lib/auth";

export default function SponsorPage() {
  const session = getSession();
  if (!hasFeature(session, "sponsorship")) {
    return (
      <p className="rounded border border-yellow-300 bg-yellow-50 p-4 text-yellow-800">
        Sponsorship tools are disabled for your role.
      </p>
    );
  }

  return (
    <section className="space-y-4">
      <header>
        <h2 className="text-lg font-semibold">Sponsor community upgrades</h2>
        <p className="text-sm text-gray-600">
          Direct resources to the buildings that need them most.
        </p>
      </header>
      <ul className="space-y-3">
        <li className="rounded border border-gray-200 bg-white p-4 shadow-sm">
          <p className="font-medium">Install backup batteries</p>
          <p className="text-sm text-gray-600">$5,000 · Building A</p>
        </li>
        <li className="rounded border border-gray-200 bg-white p-4 shadow-sm">
          <p className="font-medium">Upgrade fire doors</p>
          <p className="text-sm text-gray-600">$8,000 · Building B</p>
        </li>
      </ul>
    </section>
  );
}
