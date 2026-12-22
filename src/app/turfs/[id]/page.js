import { Suspense } from "react";
import TurfDetails from "./TurfDetails";
import { Spinner } from "@/components/ui";

// params is a Promise in Next.js 16; the client component unwraps it with use().
export default function TurfPage({ params }) {
  return (
    <Suspense fallback={<Spinner />}>
      <TurfDetails params={params} />
    </Suspense>
  );
}
