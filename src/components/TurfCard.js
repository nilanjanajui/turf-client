import Image from "next/image";
import Link from "next/link";
import { taka } from "@/lib/api";

export default function TurfCard({ turf }) {
  return (
    <Link
      href={`/turfs/${turf._id}`}
      className="group overflow-hidden rounded-xl border border-gray-200 bg-white transition hover:shadow-md"
    >
      <div className="relative aspect-video bg-gray-100">
        {/* unoptimized: images are links from any site, shown as they are */}
        <Image src={turf.image} alt={turf.name} fill unoptimized className="object-cover" />
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <h2 className="font-semibold group-hover:text-green-700">{turf.name}</h2>
          <span className="rounded-full bg-green-50 px-2 py-0.5 text-xs font-medium capitalize text-green-700">
            {turf.sportType}
          </span>
        </div>
        <p className="mt-1 text-sm text-gray-500">📍 {turf.location}</p>
        <p className="mt-3 font-semibold">
          {taka(turf.pricePerHour)} <span className="text-sm font-normal text-gray-500">/ hour</span>
        </p>
      </div>
    </Link>
  );
}
