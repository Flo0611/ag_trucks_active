interface HeroSectionProps {
  title: string;
  subtitle?: string;
  caption?: string;
}

export default function HeroSection({ title, subtitle, caption }: HeroSectionProps) {
  return (
    <section className="bg-gradient-to-br from-[#1a2f7a] to-[#2550c8] text-white text-center py-16 px-4">
      <h1
        className="text-3xl md:text-4xl font-extrabold mb-3 tracking-tight"
        style={{ fontFamily: "var(--font-display)" }}
      >
        {title}
      </h1>
      {subtitle && (
        <p className="text-white/80 text-base max-w-xl mx-auto leading-relaxed">
          {subtitle}
        </p>
      )}
      {caption && (
        <p className="text-white/55 text-sm mt-2">{caption}</p>
      )}
    </section>
  );
}
