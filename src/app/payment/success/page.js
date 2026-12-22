import { Suspense } from "react";
import VerifyPayment from "./VerifyPayment";
import { Spinner } from "@/components/ui";

export const metadata = { title: "Payment - TurfBook" };

export default function PaymentSuccessPage() {
  return (
    <div className="mx-auto max-w-lg px-4 py-16">
      <Suspense fallback={<Spinner />}>
        <VerifyPayment />
      </Suspense>
    </div>
  );
}
