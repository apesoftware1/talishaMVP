import Head from "next/head";
import Hero from "@/components/Hero";
import ServiceCard from "@/components/ServiceCard";
import LogoGrid from "@/components/LogoGrid";
import ProjectCard from "@/components/ProjectCard";
import SchemaData from "@/components/SchemaData";
import { SERVICES } from "@/utils/constants";

export default function Home() {
  return (
    <>
      <Head>
        <title>GDC Capital — Commercial & Residential Construction</title>
        <meta
          name="description"
          content="GDC Capital builds commercial and residential projects with safety, reliability, and quality. Request a quote."
        />
      </Head>
      <SchemaData type="Organization" />
      <Hero
        title="Built Right. On Time. Every Time."
        subtitle="Commercial and residential construction with uncompromising safety, schedule control, and craftsmanship."
      />
      <section className="mx-auto max-w-7xl px-6 py-12">
        <h2 className="text-2xl font-bold">Our Services</h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.slice(0, 3).map((s) => (
            <ServiceCard key={s.title} {...s} />
          ))}
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-6 py-12">
        <h2 className="text-2xl font-bold">Recent Projects</h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <ProjectCard title="Midtown Office TI" type="Commercial" />
          <ProjectCard title="Hillside Residence" type="Residential" />
          <ProjectCard title="Warehouse Retrofit" type="Renovation" />
        </div>
      </section>
      <LogoGrid />
      <section className="mx-auto max-w-7xl px-6 py-12">
        <div className="rounded-lg border border-neutral-200 bg-white p-6 flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold">Ready to get started?</h3>
            <p className="text-sm text-neutral-700">Tell us about your site, scope, and timeline.</p>
          </div>
          <a href="/contact" className="inline-flex items-center rounded-md bg-yellow-400 px-4 py-2 text-sm font-semibold text-neutral-900 shadow-sm">
            Request Quote
          </a>
        </div>
      </section>
    </>
  );
}
