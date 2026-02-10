"use client"
export function LocalBusinessSchema() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Electrician",
          name: "MPE Instalacje Elektryczne",
          url: "https://twojadomena.pl",
          telephone: "+48XXXXXXXXX",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Polska",
          },
        }),
      }}
    />
  );
}
