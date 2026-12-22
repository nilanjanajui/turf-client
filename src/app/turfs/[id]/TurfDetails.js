"use client";

import Image from "next/image";
import { use, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { useFetch } from "@/lib/useFetch";
import { api, formatHour, formatSlot, taka } from "@/lib/api";
import { ErrorBox, Spinner, buttonClass, inputClass } from "@/components/ui";

// Today's date and hour in Bangladesh, the same clock the server checks.
function nowInDhaka() {
  const now = new Date();
  return {
    today: now.toLocaleDateString("en-CA", { timeZone: "Asia/Dhaka" }),
    hour: Number(now.toLocaleString("en-US", { timeZone: "Asia/Dhaka", hour: "numeric", hourCycle: "h23" })),
  };
}

export default function TurfDetails({ params }) {
  const { id } = use(params);
  const { user } = useAuth();
  const router = useRouter();
  const { today, hour } = nowInDhaka();

  const [date, setDate] = useState(today);
  const [slot, setSlot] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const turfReq = useFetch(`/turfs/${id}`);
  const slotsReq = useFetch(`/bookings/booked-slots?turf=${id}&date=${date}`);

  if (turfReq.loading) return <Spinner />;
  if (turfReq.error) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-10">
        <ErrorBox message={turfReq.error} onRetry={turfReq.reload} />
      </div>
    );
  }

  const { turf } = turfReq.data;
  const booked = slotsReq.data?.slots ?? [];
  const hours = Array.from({ length: turf.closeHour - turf.openHour }, (_, i) => turf.openHour + i);
  const isPast = (h) => date === today && h <= hour;

  const handleBook = async () => {
    // Not logged in: log in first, then come back to this turf.
    if (!user) return router.push(`/login?redirect=/turfs/${id}`);
    setError("");
    setBusy(true);
    try {
      // 1) hold the slot  2) get a Stripe payment page  3) go there
      const { booking } = await api("/bookings", { method: "POST", body: { turfId: id, date, slot } });
      const { url } = await api("/payments/checkout", { method: "POST", body: { bookingId: booking._id } });
      window.location.href = url;
    } catch (err) {
      setError(err.message);
      if (err.status === 409) {
        setSlot(null); // someone else just took it: refresh the grid
        slotsReq.reload();
      }
      setBusy(false);
    }
  };

  return (
    <div className="mx-auto grid max-w-6xl gap-8 px-4 py-8 lg:grid-cols-5">
      <div className="lg:col-span-3">
        <div className="relative aspect-video overflow-hidden rounded-xl bg-gray-100">
          <Image src={turf.image} alt={turf.name} fill unoptimized className="object-cover" priority />
        </div>
        <h1 className="mt-5 text-3xl font-bold">{turf.name}</h1>
        <p className="mt-1 text-gray-500">📍 {turf.location}</p>
        <div className="mt-4 flex flex-wrap gap-2 text-sm">
          <span className="rounded-full bg-green-50 px-3 py-1 font-medium capitalize text-green-700">{turf.sportType}</span>
          <span className="rounded-full bg-gray-100 px-3 py-1">
            Open {formatHour(turf.openHour)} - {formatHour(turf.closeHour)}
          </span>
          <span className="rounded-full bg-gray-100 px-3 py-1">Owner: {turf.owner?.name}</span>
        </div>
        {turf.description && <p className="mt-5 whitespace-pre-line text-gray-700">{turf.description}</p>}
      </div>

      <aside className="h-fit rounded-xl border border-gray-200 bg-white p-5 lg:sticky lg:top-20 lg:col-span-2">
        <p className="text-2xl font-bold">
          {taka(turf.pricePerHour)} <span className="text-base font-normal text-gray-500">/ hour</span>
        </p>

        <label className="mt-5 block">
          <span className="text-sm font-medium">Date</span>
          <input
            type="date"
            className={inputClass}
            value={date}
            min={today}
            onChange={(e) => {
              setDate(e.target.value);
              setSlot(null);
            }}
          />
        </label>

        <p className="mt-5 text-sm font-medium">Pick a time</p>
        {slotsReq.loading ? (
          <Spinner label="Checking free slots..." />
        ) : slotsReq.error ? (
          <ErrorBox message={slotsReq.error} onRetry={slotsReq.reload} />
        ) : (
          <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3">
            {hours.map((h) => {
              const taken = booked.includes(h);
              const disabled = taken || isPast(h);
              return (
                <button
                  key={h}
                  disabled={disabled}
                  onClick={() => setSlot(h)}
                  aria-pressed={slot === h}
                  className={`rounded-lg border px-2 py-2 text-sm ${
                    slot === h
                      ? "border-green-600 bg-green-600 text-white"
                      : disabled
                        ? "cursor-not-allowed border-gray-200 bg-gray-100 text-gray-400 line-through"
                        : "border-gray-300 hover:border-green-600"
                  }`}
                  title={taken ? "Already booked" : undefined}
                >
                  {formatSlot(h)}
                </button>
              );
            })}
          </div>
        )}

        {!slotsReq.loading && hours.every((h) => booked.includes(h) || isPast(h)) && (
          <p className="mt-3 text-sm text-amber-700">No free slots on this day. Please pick another date.</p>
        )}

        {error && (
          <div className="mt-4">
            <ErrorBox message={error} />
          </div>
        )}

        {user && user.role !== "player" ? (
          <p className="mt-5 rounded-lg bg-gray-50 p-3 text-sm text-gray-600">
            Only player accounts can book. You are logged in as {user.role}.
          </p>
        ) : (
          <button className={`${buttonClass} mt-5 w-full py-3`} disabled={slot === null || busy} onClick={handleBook}>
            {busy
              ? "Taking you to payment..."
              : slot === null
                ? "Select a time"
                : user
                  ? `Book ${formatSlot(slot)} and pay ${taka(turf.pricePerHour)}`
                  : "Login to book"}
          </button>
        )}
        <p className="mt-2 text-center text-xs text-gray-500">The slot is held for you while you pay.</p>
      </aside>
    </div>
  );
}
