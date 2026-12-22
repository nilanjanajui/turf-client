"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { dashboardPath } from "@/lib/api";

export default function Navbar() {
  const { user, loading, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const router = useRouter();

  const handleLogout = async () => {
    await logout();
    setOpen(false);
    router.push("/");
  };

  const links = (
    <>
      <Link href="/turfs" onClick={() => setOpen(false)} className="hover:text-green-700">
        Find a Turf
      </Link>
      {!loading &&
        (user ? (
          <>
            <Link href={dashboardPath(user.role)} onClick={() => setOpen(false)} className="hover:text-green-700">
              Dashboard
            </Link>
            <span className="text-sm text-gray-500">
              {user.name} <span className="capitalize">({user.role})</span>
            </span>
            <button onClick={handleLogout} className="text-left text-red-600 hover:underline">
              Logout
            </button>
          </>
        ) : (
          <>
            <Link href="/login" onClick={() => setOpen(false)} className="hover:text-green-700">
              Login
            </Link>
            <Link
              href="/register"
              onClick={() => setOpen(false)}
              className="rounded-lg bg-green-600 px-4 py-2 text-white hover:bg-green-700"
            >
              Sign up
            </Link>
          </>
        ))}
    </>
  );

  return (
    <header className="sticky top-0 z-20 border-b border-gray-200 bg-white/95 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="text-xl font-bold text-green-700">
          ⚽ TurfBook
        </Link>
        <div className="hidden items-center gap-6 md:flex">{links}</div>
        <button
          className="rounded p-2 md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? "✕" : "☰"}
        </button>
      </nav>
      {open && <div className="flex flex-col gap-4 border-t border-gray-200 px-4 py-4 md:hidden">{links}</div>}
    </header>
  );
}
