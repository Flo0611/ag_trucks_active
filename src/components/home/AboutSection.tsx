import SectionTitle from "@/components/ui/SectionTitle";

export default function AboutSection() {
  return (
    <section className="max-w-3xl mx-auto px-4 sm:px-6 py-16">
      <SectionTitle className="mb-8">Présentation</SectionTitle>
      <div className="space-y-5 text-gray-600 leading-relaxed text-[15px]">
        <p>
          <strong className="text-gray-900">AG TRUCKS ACTIVE</strong> est une entreprise
          spécialisée dans la mécanique mobile poids lourds et véhicules particuliers, fondée
          par <strong className="text-gray-900">Anthony Gontier</strong>, mécanicien de
          formation avec plus de 10 ans d&apos;expérience dans le domaine de la réparation et
          de la maintenance.
        </p>
        <p>
          Fort d&apos;un parcours complet au sein d&apos;une concession poids lourds —
          apprenti, mécanicien, chef d&apos;équipe, réceptionnaire puis chef d&apos;atelier —
          AG TRUCKS ACTIVE s&apos;appuie sur une expertise technique solide et une vision
          globale du métier, alliant performance, organisation et qualité de service.
        </p>
        <p>
          AG TRUCKS ACTIVE accompagne les professionnels et les particuliers en proposant des{" "}
          <strong className="text-gray-900">interventions directement sur site</strong>, dans
          un rayon de{" "}
          <strong className="text-gray-900">50 km autour de Brive-la-Gaillarde</strong>. Ce
          fonctionnement permet de limiter l&apos;immobilisation des véhicules et
          d&apos;apporter des solutions rapides, fiables et adaptées aux contraintes de chaque
          client.
        </p>
        <p>
          L&apos;entreprise s&apos;appuie sur des valeurs de{" "}
          <strong className="text-gray-900">réactivité</strong>,{" "}
          <strong className="text-gray-900">transparence</strong> et{" "}
          <strong className="text-gray-900">professionnalisme</strong>, avec un objectif
          clair : assurer la continuité d&apos;activité et la sécurité des véhicules, sans
          compromis sur la qualité.
        </p>
      </div>
    </section>
  );
}
