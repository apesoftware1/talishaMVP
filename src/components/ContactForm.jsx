import { useState } from "react";

export default function ContactForm({ ctaLabel = "Request Quote" }) {
  const [values, setValues] = useState({ name: "", email: "", phone: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    // placeholder submit - integrate API or form service in production
    setSubmitted(true);
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-4">
      <div className="grid gap-1">
        <label htmlFor="name" className="text-sm font-medium">Full name</label>
        <input
          id="name"
          name="name"
          required
          value={values.name}
          onChange={handleChange}
          className="rounded-md border border-neutral-300 p-2 focus:outline-none focus:ring-2 focus:ring-neutral-800"
        />
      </div>
      <div className="grid gap-1">
        <label htmlFor="email" className="text-sm font-medium">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          required
          value={values.email}
          onChange={handleChange}
          className="rounded-md border border-neutral-300 p-2 focus:outline-none focus:ring-2 focus:ring-neutral-800"
        />
      </div>
      <div className="grid gap-1">
        <label htmlFor="phone" className="text-sm font-medium">Phone</label>
        <input
          id="phone"
          name="phone"
          value={values.phone}
          onChange={handleChange}
          className="rounded-md border border-neutral-300 p-2 focus:outline-none focus:ring-2 focus:ring-neutral-800"
        />
      </div>
      <div className="grid gap-1">
        <label htmlFor="message" className="text-sm font-medium">Project details</label>
        <textarea
          id="message"
          name="message"
          rows="4"
          required
          value={values.message}
          onChange={handleChange}
          className="rounded-md border border-neutral-300 p-2 focus:outline-none focus:ring-2 focus:ring-neutral-800"
        />
      </div>
      <button type="submit" className="inline-flex items-center justify-center rounded-md bg-yellow-400 px-4 py-2 text-sm font-semibold text-neutral-900 shadow-sm">
        {ctaLabel}
      </button>
      {submitted && <p role="status" className="text-sm text-green-700">Thanks! We’ll be in touch shortly.</p>}
    </form>
  );
}


