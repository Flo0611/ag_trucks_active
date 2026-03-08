import type { LucideIcon } from "lucide-react";

interface ContactInfoItemProps {
  icon: LucideIcon;
  label: string;
  children: React.ReactNode;
}

export default function ContactInfoItem({
  icon: Icon,
  label,
  children,
}: ContactInfoItemProps) {
  return (
    <div className="flex items-start gap-4">
      <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center shrink-0 mt-0.5">
        <Icon className="w-[18px] h-[18px] text-[#1a2f7a]" strokeWidth={1.75} />
      </div>
      <div>
        <p className="font-semibold text-gray-900 text-sm">{label}</p>
        {children}
      </div>
    </div>
  );
}
