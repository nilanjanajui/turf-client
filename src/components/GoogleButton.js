"use client";

import Script from "next/script";
import { useEffect, useRef, useState } from "react";

// Shows Google's own "Continue with Google" button.
// Google gives us an ID token ("credential"); we send it to our server,
// which checks it with Google and logs the user in with our own JWT.
export default function GoogleButton({ onCredential }) {
  const ref = useRef(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!ready || !ref.current) return;
    window.google.accounts.id.initialize({
      client_id: process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID,
      callback: (response) => onCredential(response.credential),
    });
    window.google.accounts.id.renderButton(ref.current, {
      theme: "outline",
      size: "large",
      text: "continue_with",
      width: 300,
    });
  }, [ready, onCredential]);

  return (
    <>
      <Script src="https://accounts.google.com/gsi/client" strategy="afterInteractive" onReady={() => setReady(true)} />
      <div ref={ref} className="flex min-h-11 justify-center" />
    </>
  );
}
