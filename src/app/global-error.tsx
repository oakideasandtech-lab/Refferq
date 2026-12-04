"use client";

import { useEffect } from "react";
import NextError from "next/error";

type PostHogWindow = Window & {
  posthog?: {
    captureException?: (error: unknown) => void;
  };
};

export default function GlobalError({
  error,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    try {
      (window as PostHogWindow).posthog?.captureException?.(error);
    } catch {}
  }, [error]);

  return (
    <html lang="en">
      <body>
        <NextError statusCode={0} />
      </body>
    </html>
  );
}
