import Head from "next/head";
import { FAQS, COLORS } from "@/utils/constants";

const PLANS = [
  {
    name: "Basic",
    price: "$5–$20/sqft",
    features: ["Site walk & estimate", "Baseline schedule", "Standard QA/QC"],
    highlight: false,
  },
  {
    name: "Standard",
    price: "$25–$60/sqft",
    features: ["Value engineering", "Weekly progress reports", "Enhanced safety controls"],
    highlight: true,
  },
  {
    name: "Premium",
    price: "Custom",
    features: ["Design-build integration", "Owner’s rep support", "Phasing & logistics plan"],
    highlight: false,
  },
];

export default function Pricing() {
  return (
    <>
      <Head>
        <title>Pricing — GDC Capital</title>
        <meta name="description" content="Transparent pricing tiers with comparison and FAQs. Request a custom quote." />
      </Head>
      <section className="mx-auto max-w-7xl px-6 py-12">
        <h1 className="text-3xl font-bold">Pricing</h1>
        <p className="mt-2 text-neutral-700">
          Pricing varies by scope, materials, and site conditions. Use these ranges to plan budgets—then request a custom quote.
        </p>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {PLANS.map((p) => (
            <div
              key={p.name}
              className={`rounded-lg border border-neutral-200 bg-white p-6 ${p.highlight ? "ring-2 ring-yellow-400" : ""}`}
            >
              <h2 className="text-xl font-bold">{p.name}</h2>
              <p className="mt-1 text-2xl font-extrabold" style={{ color: COLORS.steelCharcoal }}>{p.price}</p>
              <ul className="mt-4 grid gap-2 text-sm text-neutral-700">
                {p.features.map((f) => (
                  <li key={f} className="flex items-center gap-2">
                    <span aria-hidden>✔</span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <a href="/contact" className="mt-6 inline-flex items-center rounded-md bg-yellow-400 px-4 py-2 text-sm font-semibold text-neutral-900">
                Request Quote
              </a>
            </div>
          ))}
        </div>

        <div className="mt-12 overflow-x-auto">
          <table className="min-w-full border-collapse overflow-hidden rounded-lg border border-neutral-200 bg-white text-left text-sm">
            <thead className="bg-neutral-50">
              <tr>
                <th className="px-4 py-3 font-semibold">Feature</th>
                <th className="px-4 py-3 font-semibold">Basic</th>
                <th className="px-4 py-3 font-semibold">Standard</th>
                <th className="px-4 py-3 font-semibold">Premium</th>
              </tr>
            </thead>
            <tbody>
              {[
                { feature: "Dedicated PM", Basic: "—", Standard: "✓", Premium: "✓" },
                { feature: "Design-Build", Basic: "—", Standard: "—", Premium: "✓" },
                { feature: "Weekly Reports", Basic: "—", Standard: "✓", Premium: "✓" },
                { feature: "Value Engineering", Basic: "—", Standard: "✓", Premium: "✓" },
              ].map((row) => (
                <tr key={row.feature} className="border-t">
                  <td className="px-4 py-3 font-medium">{row.feature}</td>
                  <td className="px-4 py-3">{row.Basic}</td>
                  <td className="px-4 py-3">{row.Standard}</td>
                  <td className="px-4 py-3">{row.Premium}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {FAQS.map((f, i) => (
            <div key={i} className="rounded-lg border border-neutral-200 bg-white p-6">
              <p className="font-semibold">{f.q}</p>
              <p className="mt-2 text-neutral-700">{f.a}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}


