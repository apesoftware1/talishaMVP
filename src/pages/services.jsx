import Head from "next/head";
import ServiceCard from "@/components/ServiceCard";
import { SERVICES } from "@/utils/constants";

export default function Services() {
  return (
    <>
      <Head>
        <title>Services — GDC Capital</title>
        <meta name="description" content="Commercial, residential, renovations, project management, and design-build." />
      </Head>
      <section className="mx-auto max-w-7xl px-6 py-12">
        <h1 className="text-3xl font-bold">Services</h1>
        <p className="mt-2 text-neutral-700">Delivery models tailored to scope, schedule, and budget.</p>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s) => (
            <ServiceCard key={s.title} {...s} />
          ))}
        </div>
      </section>
    </>
  );
}


