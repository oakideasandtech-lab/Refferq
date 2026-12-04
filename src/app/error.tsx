"use client";

import { useEffect } from "react";

type PostHogWindow = Window & {
  posthog?: {
    captureException?: (error: unknown) => void;
  };
};

export default function ErrorPage({
  error,
  reset,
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
    <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
      <h1 className="text-2xl font-bold mb-2">Something went wrong</h1>
      <p className="text-sm text-muted-foreground mb-6">
        An unexpected error occurred while loading this page.
      </p>
      <button
        onClick={() => reset()}
        className="px-4 py-2 rounded-md bg-primary text-primary-foreground text-sm font-medium"
      >
        Try again
      </button>
    </div>
  );
}
