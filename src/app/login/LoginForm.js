"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { dashboardPath, safeRedirect } from "@/lib/api";
import GoogleButton from "@/components/GoogleButton";
import { ErrorBox, buttonClass, inputClass } from "@/components/ui";

export default function LoginForm() {
  const { user, login, googleLogin } = useAuth();
  const router = useRouter();
  const redirect = safeRedirect(useSearchParams().get("redirect"));
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  // Already logged in (or just logged in): go back to the page they wanted.
  useEffect(() => {
    if (user) router.replace(redirect || dashboardPath(user.role));
  }, [user, redirect, router]);

  const run = async (action) => {
    setError("");
    setBusy(true);
    try {
      await action();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(form.email)) return setError("Please enter a valid email");
    if (!form.password) return setError("Please enter your password");
    run(() => login(form.email, form.password));
  };

  return (
    <div className="mx-auto max-w-md px-4 py-12">
      <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
        <h1 className="text-2xl font-bold">Welcome back</h1>
        <p className="mt-1 text-gray-500">Log in to book your next game.</p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
          <label className="block">
            <span className="text-sm font-medium">Email</span>
            <input
              type="email"
              className={inputClass}
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              autoComplete="email"
            />
          </label>
          <label className="block">
            <span className="text-sm font-medium">Password</span>
            <input
              type="password"
              className={inputClass}
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              autoComplete="current-password"
            />
          </label>
          {error && <ErrorBox message={error} />}
          <button className={`${buttonClass} w-full`} disabled={busy}>
            {busy ? "Logging in..." : "Login"}
          </button>
        </form>

        <div className="my-6 flex items-center gap-3 text-sm text-gray-400">
          <span className="h-px flex-1 bg-gray-200" /> or <span className="h-px flex-1 bg-gray-200" />
        </div>
        <GoogleButton onCredential={(credential) => run(() => googleLogin(credential))} />

        <p className="mt-6 text-center text-sm text-gray-500">
          New here?{" "}
          <Link
            href={redirect ? `/register?redirect=${encodeURIComponent(redirect)}` : "/register"}
            className="font-medium text-green-700 hover:underline"
          >
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
}
