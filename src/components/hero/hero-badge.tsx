export default function HeroBadge() {
    return (
        <div className="inline-flex items-center gap-2.5 bg-accent/15 border border-accent/35 rounded-full px-[18px] py-1.5 mb-8">
            <span className="w-2 h-2 rounded-full bg-accent-light animate-blink" />
            <span className="text-[12px] text-accent-light font-semibold tracking-[0.05em] uppercase">
        Disponible · Urgences 24h/7j
      </span>
        </div>
    );
}