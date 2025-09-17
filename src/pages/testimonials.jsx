import Head from "next/head";

const TESTIMONIALS = [
  { name: "J. Rivera", role: "Facilities Director", text: "On time, zero incidents, and pristine turnover." },
  { name: "C. Patel", role: "Homeowner", text: "Transparent, communicative, and beautiful results." },
  { name: "M. Chen", role: "Asset Manager", text: "Change orders were fair and controlled—great partner." },
];

export default function Testimonials() {
  return (
    <>
      <Head>
        <title>Testimonials — GDC Capital</title>
        <meta name="description" content="Client testimonials and case studies for GDC Capital." />
      </Head>
      <section className="mx-auto max-w-7xl px-6 py-12">
        <h1 className="text-3xl font-bold">Testimonials</h1>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <blockquote key={i} className="rounded-lg border border-neutral-200 bg-white p-6">
              <p className="text-neutral-800">“{t.text}”</p>
              <footer className="mt-3 text-sm text-neutral-600">— {t.name}, {t.role}</footer>
            </blockquote>
          ))}
        </div>
      </section>
    </>
  );
}


