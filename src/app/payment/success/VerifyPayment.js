"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { api, formatSlot, taka } from "@/lib/api";
import { ErrorBox, Spinner, buttonClass } from "@/components/ui";

// Stripe sends the player here with ?session_id=... after paying.
// Reaching this page proves nothing (anyone can type the URL), so we ask our
// server, which asks Stripe, whether the payment really happened.
export default function VerifyPayment() {
  const sessionId = useSearchParams().get("session_id");
  const [result, setResult] = useState(null); // { booking } or { error }

  useEffect(() => {
    if (!sessionId) return;
    // Safe to run twice (React dev mode does): the server ignores a repeat verify.
    api("/payments/verify", { method: "POST", body: { sessionId } })
      .then((data) => setResult({ booking: data.booking }))
      .catch((err) => setResult({ error: err.message }));
  }, [sessionId]);

  const myBookings = (
    <Link href="/dashboard/player/bookings" className={`${buttonClass} mt-6 inline-block`}>
      Go to my bookings
    </Link>
  );

  if (!sessionId) return <ErrorBox message="No payment found in this link." />;
  if (!result) return <Spinner label="Confirming your payment with Stripe..." />;
  if (result.error) {
    return (
      <div className="text-center">
        <ErrorBox message={result.error} />
        {myBookings}
      </div>
    );
  }

  const b = result.booking;
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-8 text-center">
      <p className="text-5xl">✅</p>
      <h1 className="mt-4 text-2xl font-bold">Payment successful</h1>
      <p className="mt-2 text-gray-600">
        {b.date}, {formatSlot(b.slot)} · {taka(b.price)}
      </p>
      <p className="mt-4 rounded-lg bg-blue-50 p-3 text-sm text-blue-800">
        Your booking is <b>paid</b>. The turf owner will approve it soon.
      </p>
      {myBookings}
    </div>
  );
}
