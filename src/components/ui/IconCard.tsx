import type { LucideIcon } from "lucide-react";

interface IconCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  /** "default" = left-aligned with square icon | "centered" = centered with round icon */
  variant?: "default" | "centered";
}

export default function IconCard({
  icon: Icon,
  title,
  description,
  variant = "default",
}: IconCardProps) {
  if (variant === "centered") {
    return (
      <div className="bg-white border border-gray-100 rounded-2xl p-6 text-center shadow-sm hover:shadow-md transition-shadow">
        <div className="w-14 h-14 rounded-full bg-blue-100 flex items-center justify-center mx-auto mb-4">
          <Icon className="w-7 h-7 text-[#1a2f7a]" strokeWidth={1.5} />
        </div>
        <h3 className="font-semibold text-gray-900 mb-1.5 text-[15px]">{title}</h3>
        <p className="text-gray-500 text-sm leading-relaxed whitespace-pre-line">{description}</p>
      </div>
    );
  }

  return (
    <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
      <div className="w-11 h-11 rounded-xl bg-blue-50 flex items-center justify-center mb-4">
        <Icon className="w-5 h-5 text-[#1a2f7a]" strokeWidth={1.75} />
      </div>
      <h3 className="font-semibold text-gray-900 mb-1.5 text-[15px] leading-snug">{title}</h3>
      <p className="text-gray-500 text-sm leading-relaxed whitespace-pre-line">{description}</p>
    </div>
  );
}
