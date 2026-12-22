import { Suspense } from "react";
import RegisterForm from "./RegisterForm";
import { Spinner } from "@/components/ui";

export const metadata = { title: "Sign up - TurfBook" };

export default function RegisterPage() {
  return (
    <Suspense fallback={<Spinner />}>
      <RegisterForm />
    </Suspense>
  );
}
