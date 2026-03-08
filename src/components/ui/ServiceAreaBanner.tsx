interface ServiceAreaBannerProps {
  title?: string;
  highlight?: string;
  caption?: string;
}

export default function ServiceAreaBanner({
  title = "Zone d'Intervention",
  highlight = "50 km autour de Brive-la-Gaillarde",
  caption = "Interventions rapides sur site pour limiter l'immobilisation de vos véhicules",
}: ServiceAreaBannerProps) {
  return (
    <section className="bg-[#1a2f7a] py-12 px-4 text-center text-white">
      <h2
        className="text-xl font-bold mb-2"
        style={{ fontFamily: "var(--font-display)" }}
      >
        {title}
      </h2>
      <p className="text-white/75 mb-1 text-[15px]">
        Nous intervenons dans un rayon de{" "}
        <strong className="text-white">{highlight}</strong>
      </p>
      <p className="text-white/60 text-sm">{caption}</p>
    </section>
  );
}
