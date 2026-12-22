"use client";

import Link from "next/link";
import { useFetch } from "@/lib/useFetch";
import { taka } from "@/lib/api";
import { ErrorBox, Spinner, StatCard, buttonClass } from "@/components/ui";

export default function PlayerOverview() {
  const { data, error, loading, reload } = useFetch("/stats");
  if (loading) return <Spinner />;
  if (error) return <ErrorBox message={error} onRetry={reload} />;

  const total = Object.values(data.bookings).reduce((a, b) => a + b, 0);
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">My overview</h1>
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Upcoming games" value={data.upcoming} hint="Paid or approved" />
        <StatCard label="Total bookings" value={total} />
        <StatCard label="Total spent" value={taka(data.spent)} />
      </div>
      <Link href="/turfs" className={`${buttonClass} inline-block`}>
        Book a turf
      </Link>
    </div>
  );
}
