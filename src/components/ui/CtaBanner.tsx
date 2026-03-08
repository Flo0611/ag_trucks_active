import Link from "next/link";

interface CtaBannerProps {
  title: string;
  subtitle: string;
  buttonLabel: string;
  buttonHref: string;
}

export default function CtaBanner({
  title,
  subtitle,
  buttonLabel,
  buttonHref,
}: CtaBannerProps) {
  return (
    <section className="bg-[#1a2f7a] py-16 px-4 text-center text-white">
      <h2
        className="text-2xl md:text-3xl font-bold mb-3"
        style={{ fontFamily: "var(--font-display)" }}
      >
        {title}
      </h2>
      <p className="text-white/70 mb-8 text-base max-w-lg mx-auto">{subtitle}</p>
      <Link
        href={buttonHref}
        className="inline-block bg-white text-[#1a2f7a] font-semibold px-8 py-3 rounded-xl hover:bg-blue-50 transition-colors shadow-md text-sm"
      >
        {buttonLabel}
      </Link>
    </section>
  );
}
