"use client";

import { useFetch } from "@/lib/useFetch";
import { taka } from "@/lib/api";
import { ErrorBox, Spinner, StatCard } from "@/components/ui";
import RevenueChart from "@/components/RevenueChart";

export default function AdminOverview() {
  const { data, error, loading, reload } = useFetch("/stats");
  if (loading) return <Spinner />;
  if (error) return <ErrorBox message={error} onRetry={reload} />;

  const total = Object.values(data.bookings).reduce((a, b) => a + b, 0);
  const r = data.usersByRole;
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Admin overview</h1>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Users"
          value={data.users}
          hint={`${r.player ?? 0} players · ${r.owner ?? 0} owners · ${r.admin ?? 0} admins`}
        />
        <StatCard label="Turfs" value={data.turfs} />
        <StatCard label="Bookings" value={total} hint={`${data.bookings.cancelled ?? 0} cancelled`} />
        <StatCard label="Revenue" value={taka(data.revenue)} hint="Refunds excluded" />
      </div>
      <RevenueChart chart={data.chart} />
    </div>
  );
}
