export interface PricingRow {
  service: string;
  priceExTax: string;
  priceIncTax: string;
}

interface PricingTableProps {
  title: string;
  subtitle?: string;
  rows: PricingRow[];
}

export default function PricingTable({ title, subtitle, rows }: PricingTableProps) {
  return (
    <div className="mb-12">
      <h2
        className="text-xl font-bold text-gray-900 mb-1"
        style={{ fontFamily: "var(--font-display)" }}
      >
        {title}
      </h2>
      {subtitle && <p className="text-gray-500 text-sm mb-4">{subtitle}</p>}

      <div className="overflow-hidden rounded-xl border border-gray-200 shadow-sm">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-[#1a2f7a] text-white">
              <th className="text-left px-5 py-3.5 font-semibold">Prestation</th>
              <th className="text-right px-5 py-3.5 font-semibold">HT</th>
              <th className="text-right px-5 py-3.5 font-semibold">TTC</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, index) => (
              <tr key={row.service} className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                <td className="px-5 py-3.5 text-gray-700">{row.service}</td>
                <td className="px-5 py-3.5 text-right text-gray-700">{row.priceExTax}</td>
                <td className="px-5 py-3.5 text-right text-gray-700 font-medium">{row.priceIncTax}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
