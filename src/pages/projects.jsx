import Head from "next/head";
import { useState } from "react";
import ProjectCard from "@/components/ProjectCard";

const FILTERS = ["All", "Commercial", "Residential", "Renovation"];

export default function Projects() {
  const [filter, setFilter] = useState("All");
  return (
    <>
      <Head>
        <title>Projects — GDC Capital</title>
        <meta name="description" content="Explore our commercial, residential, and renovation projects." />
      </Head>
      <section className="mx-auto max-w-7xl px-6 py-12">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold">Projects</h1>
          <div className="inline-flex gap-2">
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`rounded-md border px-3 py-1.5 text-sm ${filter === f ? "bg-neutral-900 text-white" : "bg-white"}`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <ProjectCard title="Midtown Office TI" type="Commercial" />
          <ProjectCard title="Hillside Residence" type="Residential" />
          <ProjectCard title="Warehouse Retrofit" type="Renovation" />
          <ProjectCard title="Retail Buildout" type="Commercial" />
          <ProjectCard title="Lakeview Multi-Family" type="Residential" />
          <ProjectCard title="Historic Facade" type="Renovation" />
        </div>
      </section>
    </>
  );
}


