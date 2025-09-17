import Head from "next/head";
import Hero from "@/components/Hero";

export default function About() {
  return (
    <>
      <Head>
        <title>About — GDC Capital</title>
        <meta name="description" content="Our story, mission, and safety culture at GDC Capital." />
      </Head>
      <Hero
        title="Built on Safety, Driven by Results"
        subtitle="Two decades of delivering commercial and residential projects with rigor, transparency, and pride."
        image="/images/hero.jpg"
      />
      <section className="mx-auto max-w-7xl px-6 py-12 grid gap-10 lg:grid-cols-2">
        <div className="rounded-lg border border-neutral-200 bg-white p-6">
          <h2 className="text-xl font-bold">Our Story</h2>
          <p className="mt-3 text-neutral-700">
            GDC Capital started with a simple belief: projects succeed when people are safe and schedules are respected.
            Today, our teams deliver complex builds across sectors with the same hands-on accountability we were founded on.
          </p>
        </div>
        <div className="rounded-lg border border-neutral-200 bg-white p-6">
          <h2 className="text-xl font-bold">Mission & Certifications</h2>
          <ul className="mt-3 list-disc pl-5 text-neutral-700">
            <li>Zero incidents through proactive safety planning</li>
            <li>OSHA-compliant programs with weekly toolbox talks</li>
            <li>ISO-aligned quality processes and documentation</li>
          </ul>
        </div>
      </section>
    </>
  );
}


