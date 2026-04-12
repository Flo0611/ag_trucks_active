export function JsonLd() {
  const localBusiness = {
    "@context": "https://schema.org",
    "@type": "AutoRepair",
    name: "AG Truck Active",
    description:
      "Spécialiste en mécanique mobile poids lourds et véhicules particuliers. Interventions directement sur site dans un rayon de 50 km autour de Brive-la-Gaillarde.",
    url: "https://ag-truck-active.fr",
    telephone: "+33671061987",
    email: "agtruckactive@gmail.com",
    founder: {
      "@type": "Person",
      name: "Anthony Gontier",
    },
    areaServed: {
      "@type": "GeoCircle",
      geoMidpoint: {
        "@type": "GeoCoordinates",
        latitude: 45.1598,
        longitude: 1.5339,
      },
      geoRadius: "50000",
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Brive-la-Gaillarde",
      addressRegion: "Corrèze",
      addressCountry: "FR",
      postalCode: "19100",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 45.1598,
      longitude: 1.5339,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "07:00",
        closes: "19:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Saturday",
        opens: "08:00",
        closes: "12:00",
      },
    ],
    priceRange: "€€",
    image: "https://ag-truck-active.fr/assets/logo2.svg",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Services de mécanique mobile",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Diagnostic électrique et mécanique",
            description:
              "Analyse approfondie de vos véhicules pour identifier les pannes. Lecture des codes défauts.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Réparation et remplacement de pièces",
            description:
              "Interventions qualifiées sur tous types de pièces mécaniques.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Maintenance et entretien",
            description: "Entretien préventif et curatif de vos véhicules.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Préparation et passage aux mines",
            description: "Mise en conformité et convoyage aux mines.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Dépannage et interventions d'urgence",
            description:
              "Service rapide disponible sur site pour vos urgences.",
          },
        },
      ],
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusiness) }}
    />
  );
}
