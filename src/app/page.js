import Link from "next/link";

const STEPS = [
  { title: "Find a turf", text: "Search by area, sport and price." },
  { title: "Pick an hour", text: "See free slots and book in one click." },
  { title: "Pay online", text: "Secure payment with Stripe. The owner confirms." },
];

export default function Home() {
  return (
    <div>
      <section className="bg-gradient-to-br from-green-700 to-green-500 text-white">
        <div className="mx-auto max-w-6xl px-4 py-20 md:py-28">
          <h1 className="max-w-2xl text-4xl font-bold leading-tight md:text-5xl">
            Book a football, cricket or badminton turf by the hour.
          </h1>
          <p className="mt-4 max-w-xl text-lg text-green-50">
            No more phone calls to check if a slot is free. See what&apos;s open, book it and pay online.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/turfs" className="rounded-lg bg-white px-5 py-3 font-semibold text-green-700 hover:bg-green-50">
              Find a turf
            </Link>
            <Link href="/register" className="rounded-lg border border-white/70 px-5 py-3 font-semibold hover:bg-white/10">
              List your turf
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-6 px-4 py-16 md:grid-cols-3">
        {STEPS.map((s, i) => (
          <div key={s.title} className="rounded-xl border border-gray-200 bg-white p-6">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-green-100 font-bold text-green-700">
              {i + 1}
            </span>
            <h2 className="mt-4 text-lg font-semibold">{s.title}</h2>
            <p className="mt-1 text-gray-600">{s.text}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
