"use client";

import Link from "next/link";
import { useFetch } from "@/lib/useFetch";
import { taka } from "@/lib/api";
import { ErrorBox, Spinner, StatCard } from "@/components/ui";
import RevenueChart from "@/components/RevenueChart";

export default function OwnerOverview() {
  const { data, error, loading, reload } = useFetch("/stats");
  if (loading) return <Spinner />;
  if (error) return <ErrorBox message={error} onRetry={reload} />;

  const total = Object.values(data.bookings).reduce((a, b) => a + b, 0);
  const waiting = data.bookings.paid ?? 0;
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Owner overview</h1>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="My turfs" value={data.turfs} />
        <StatCard label="Waiting for approval" value={waiting} />
        <StatCard label="Total bookings" value={total} />
        <StatCard label="Revenue" value={taka(data.revenue)} hint="Refunds excluded" />
      </div>
      {waiting > 0 && (
        <Link href="/dashboard/owner/bookings" className="block rounded-lg bg-blue-50 p-4 text-blue-800 hover:bg-blue-100">
          {waiting} paid booking{waiting > 1 ? "s are" : " is"} waiting for your approval →
        </Link>
      )}
      <RevenueChart chart={data.chart} />
    </div>
  );
}
