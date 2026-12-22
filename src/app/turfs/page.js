import { Suspense } from "react";
import TurfList from "./TurfList";
import { Spinner } from "@/components/ui";

export const metadata = { title: "Find a turf - TurfBook" };

export default function TurfsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="text-3xl font-bold">Find a turf</h1>
      <Suspense fallback={<Spinner />}>
        <TurfList />
      </Suspense>
    </div>
  );
}
