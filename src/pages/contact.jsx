import Head from "next/head";
import ContactForm from "@/components/ContactForm";

export default function Contact() {
  return (
    <>
      <Head>
        <title>Contact — GDC Capital</title>
        <meta name="description" content="Contact GDC Capital for quotes, bids, or general inquiries." />
      </Head>
      <section className="mx-auto max-w-7xl px-6 py-12 grid gap-8 lg:grid-cols-2">
        <div className="rounded-lg border border-neutral-200 bg-white p-6">
          <h1 className="text-3xl font-bold">Contact</h1>
          <p className="mt-2 text-neutral-700">We typically respond within one business day.</p>
          <div className="mt-6">
            <ContactForm />
          </div>
        </div>
        <div className="rounded-lg border border-neutral-200 bg-white p-6">
          <h2 className="text-lg font-semibold">Location</h2>
          <div className="mt-3 h-64 w-full rounded-md bg-neutral-100 grid place-items-center text-neutral-600">
            Google Map Placeholder
          </div>
          <p className="mt-4 text-sm text-neutral-700">1200 Concrete Ave, Suite 400, Denver, CO 80202</p>
          <p className="text-sm text-neutral-700">+1 (555) 012-3456</p>
          <p className="text-sm text-neutral-700">estimating@gdccapital.com</p>
        </div>
      </section>
    </>
  );
}


