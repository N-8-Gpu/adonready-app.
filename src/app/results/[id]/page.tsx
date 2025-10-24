import { notFound } from "next/navigation";
import { getResult } from "../../../lib/db";
import { Badge } from "../../../components/Badge";
import { CertificateButton } from "../../../components/CertificateButton";
import { getSession } from "../../../lib/auth";

interface ResultPageProps {
  params: { id: string };
}

export default function ResultDetailPage({ params }: ResultPageProps) {
  const result = getResult(params.id);
  const session = getSession();

  if (!result) {
    notFound();
  }

  const resolved = result;

  return (
    <article className="space-y-4 rounded border border-gray-200 bg-white p-6 shadow-sm">
      <header className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-semibold">{resolved.description}</h2>
          <p className="text-sm text-gray-500">{resolved.location}</p>
        </div>
        <Badge status={resolved.status} />
      </header>
      <section>
        <h3 className="font-semibold">Category</h3>
        <p className="text-sm text-gray-700">{resolved.category}</p>
      </section>
      <section>
        <h3 className="font-semibold">Attachments</h3>
        {resolved.attachments.length ? (
          <ul className="list-disc pl-5 text-sm text-gray-700">
            {resolved.attachments.map((file) => (
              <li key={file}>{file}</li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-gray-500">No attachments.</p>
        )}
      </section>
      {session.featureFlags.certificate ? (
        <CertificateButton description={resolved.description} location={resolved.location} />
      ) : null}
    </article>
  );
}
