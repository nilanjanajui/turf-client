"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { dashboardPath, safeRedirect } from "@/lib/api";
import GoogleButton from "@/components/GoogleButton";
import { ErrorBox, buttonClass, inputClass } from "@/components/ui";

// Same rules as the server's zod schema, checked here first for quick feedback.
// The server checks again: the client can always be bypassed.
function validate({ name, email, password }) {
  const errors = {};
  if (name.trim().length < 2) errors.name = "Name must be at least 2 characters";
  if (!/^\S+@\S+\.\S+$/.test(email)) errors.email = "Please enter a valid email";
  if (password.length < 6) errors.password = "Password must be at least 6 characters";
  else if (!/[A-Z]/.test(password)) errors.password = "Password needs an uppercase letter";
  else if (!/[0-9]/.test(password)) errors.password = "Password needs a number";
  return errors;
}

const ROLES = [
  { value: "player", title: "I want to play", text: "Find turfs and book slots" },
  { value: "owner", title: "I own a turf", text: "List your turf and get bookings" },
];

export default function RegisterForm() {
  const { user, register, googleLogin } = useAuth();
  const router = useRouter();
  const redirect = safeRedirect(useSearchParams().get("redirect"));
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "player" });
  const [errors, setErrors] = useState({});
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (user) router.replace(redirect || dashboardPath(user.role));
  }, [user, redirect, router]);

  const set = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const found = validate(form);
    setErrors(found);
    setError("");
    if (Object.keys(found).length) return;

    setBusy(true);
    try {
      await register(form);
    } catch (err) {
      // Show the server's field errors next to the right input.
      if (err.errors) setErrors(Object.fromEntries(err.errors.map((x) => [x.field, x.message])));
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  const field = (name, label, type, autoComplete) => (
    <label className="block">
      <span className="text-sm font-medium">{label}</span>
      <input
        type={type}
        className={inputClass}
        value={form[name]}
        onChange={set(name)}
        autoComplete={autoComplete}
        aria-invalid={!!errors[name]}
      />
      {errors[name] && <span className="mt-1 block text-sm text-red-600">{errors[name]}</span>}
    </label>
  );

  return (
    <div className="mx-auto max-w-md px-4 py-12">
      <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
        <h1 className="text-2xl font-bold">Create your account</h1>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
          <fieldset className="grid grid-cols-2 gap-3">
            <legend className="sr-only">Account type</legend>
            {ROLES.map((r) => (
              <label
                key={r.value}
                className={`cursor-pointer rounded-lg border p-3 text-sm ${
                  form.role === r.value ? "border-green-600 bg-green-50" : "border-gray-300"
                }`}
              >
                <input type="radio" name="role" value={r.value} checked={form.role === r.value} onChange={set("role")} className="sr-only" />
                <span className="block font-medium">{r.title}</span>
                <span className="text-gray-500">{r.text}</span>
              </label>
            ))}
          </fieldset>
          {field("name", "Full name", "text", "name")}
          {field("email", "Email", "email", "email")}
          {field("password", "Password", "password", "new-password")}
          <p className="text-xs text-gray-500">At least 6 characters, with an uppercase letter and a number.</p>
          {error && <ErrorBox message={error} />}
          <button className={`${buttonClass} w-full`} disabled={busy}>
            {busy ? "Creating account..." : "Sign up"}
          </button>
        </form>

        <div className="my-6 flex items-center gap-3 text-sm text-gray-400">
          <span className="h-px flex-1 bg-gray-200" /> or <span className="h-px flex-1 bg-gray-200" />
        </div>
        <GoogleButton
          onCredential={async (credential) => {
            try {
              await googleLogin(credential);
            } catch (err) {
              setError(err.message);
            }
          }}
        />
        <p className="mt-2 text-center text-xs text-gray-500">Google sign-up creates a player account.</p>

        <p className="mt-6 text-center text-sm text-gray-500">
          Already have an account?{" "}
          <Link href="/login" className="font-medium text-green-700 hover:underline">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}
