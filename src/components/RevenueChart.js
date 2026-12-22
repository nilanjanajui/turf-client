import { taka } from "@/lib/api";

// Simple bar chart: each bar's height is its share of the biggest month.
// chart = [{ month: "2026-07", revenue: 4500 }, ...] from GET /api/stats
export default function RevenueChart({ chart }) {
  const max = Math.max(...chart.map((m) => m.revenue), 1); // 1 avoids dividing by 0
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5">
      <p className="font-medium">Revenue, last 6 months</p>
      <div className="mt-4 flex h-48 items-end gap-3">
        {chart.map(({ month, revenue }) => {
          const label = new Date(`${month}-01`).toLocaleDateString("en", { month: "short" });
          return (
            <div key={month} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
              <span className="text-xs text-gray-500">{revenue ? taka(revenue) : ""}</span>
              <div
                className="w-full rounded-t bg-green-500"
                style={{ height: `${(revenue / max) * 100}%`, minHeight: 2 }}
                title={`${label}: ${taka(revenue)}`}
              />
              <span className="text-xs text-gray-600">{label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
