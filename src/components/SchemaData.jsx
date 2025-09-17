export default function SchemaData({ type = "Organization", data = {} }) {
  const payload = {
    "@context": "https://schema.org",
    "@type": type,
    name: "GDC Capital",
    url: "https://www.gdccapital.example",
    logo: "/images/logo.svg",
    ...data,
  };
  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(payload) }} />
  );
}


