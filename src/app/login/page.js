import { Suspense } from "react";
import LoginForm from "./LoginForm";
import { Spinner } from "@/components/ui";

export const metadata = { title: "Login - TurfBook" };

// LoginForm reads ?redirect= from the URL, so it must sit inside Suspense.
export default function LoginPage() {
  return (
    <Suspense fallback={<Spinner />}>
      <LoginForm />
    </Suspense>
  );
}
