"use client";

import Link from "next/link";
import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { dashboardPath } from "@/lib/api";
import { Spinner } from "@/components/ui";

// Each role has its own menu.
const MENUS = {
  player: [
    { href: "/dashboard/player", label: "Overview" },
    { href: "/dashboard/player/bookings", label: "My Bookings" },
  ],
  owner: [
    { href: "/dashboard/owner", label: "Overview" },
    { href: "/dashboard/owner/turfs", label: "My Turfs" },
    { href: "/dashboard/owner/bookings", label: "Booking Requests" },
  ],
  admin: [
    { href: "/dashboard/admin", label: "Overview" },
    { href: "/dashboard/admin/users", label: "Users" },
    { href: "/dashboard/admin/payments", label: "Payments" },
  ],
};

export default function DashboardLayout({ children }) {
  const { user, loading } = useAuth();
  const pathname = usePathname();
  const router = useRouter();
  const section = pathname.split("/")[2]; // "player" in /dashboard/player/bookings

  // proxy.js already sent visitors without a cookie to /login. This catches an
  // expired cookie, and keeps each role inside its own dashboard.
  // (Only a UI guard: the server's role middleware is what protects the data.)
  useEffect(() => {
    if (loading) return;
    if (!user) router.replace(`/login?redirect=${encodeURIComponent(pathname)}`);
    else if (section !== user.role) router.replace(dashboardPath(user.role));
  }, [user, loading, section, pathname, router]);

  // Still checking, or about to redirect: keep the page hidden. It is still
  // rendered (Next.js needs that), and any data it asks for is checked by the server.
  if (loading || !user || section !== user.role) {
    return (
      <>
        <Spinner />
        <div hidden>{children}</div>
      </>
    );
  }

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-6 md:flex-row">
      <aside className="md:w-56 md:shrink-0">
        <p className="mb-2 hidden text-xs font-semibold uppercase tracking-wide text-gray-500 md:block">
          {user.role} dashboard
        </p>
        <nav className="flex gap-2 overflow-x-auto md:flex-col">
          {MENUS[user.role].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium ${
                pathname === item.href ? "bg-green-600 text-white" : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </aside>
      <section className="min-w-0 flex-1">{children}</section>
    </div>
  );
}
