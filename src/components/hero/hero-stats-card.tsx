interface HeroStatsCardProps {
    title: string
    value: string | number
}

export default function HeroStatsCard({title, value}: HeroStatsCardProps) {
    return (
        <div key={value} className="bg-white/5 py-4.5 px-4 text-center">
            <p className="font-condensed font-black text-[34px] text-accent-light leading-none mb-1.5">{title}</p>
            <p className="text-[11px] text-white/40 uppercase tracking-[0.08em] font-medium">{value}</p>
        </div>
    );
}