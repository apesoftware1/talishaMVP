import Head from "next/head";

const ROLES = [
  { title: "Project Manager", location: "Denver, CO", type: "Full-time" },
  { title: "Site Superintendent", location: "Denver, CO", type: "Full-time" },
  { title: "Estimator", location: "Remote", type: "Contract" },
];

export default function Careers() {
  return (
    <>
      <Head>
        <title>Careers — GDC Capital</title>
        <meta name="description" content="Open roles, benefits, and culture at GDC Capital." />
      </Head>
      <section className="mx-auto max-w-7xl px-6 py-12">
        <h1 className="text-3xl font-bold">Careers</h1>
        <p className="mt-2 text-neutral-700">Join a safety-first team delivering complex projects.</p>
        <div className="mt-6 grid gap-4">
          {ROLES.map((r) => (
            <div key={r.title} className="flex items-center justify-between rounded-lg border border-neutral-200 bg-white p-4">
              <div>
                <p className="font-semibold">{r.title}</p>
                <p className="text-sm text-neutral-600">{r.location} • {r.type}</p>
              </div>
              <a href="/contact" className="rounded-md bg-neutral-900 px-4 py-2 text-sm font-semibold text-white">Apply</a>
            </div>
          ))}
        </div>
        <div className="mt-10 rounded-lg border border-neutral-200 bg-white p-6">
          <h2 className="text-lg font-semibold">Benefits</h2>
          <ul className="mt-2 grid gap-1 text-sm text-neutral-700">
            <li>Medical, dental, and vision</li>
            <li>401(k) with match</li>
            <li>Paid training and certifications</li>
          </ul>
        </div>
      </section>
    </>
  );
}


