import { PostHog } from "posthog-node";

let posthogServer: PostHog | null = null;
let warnedMissingKey = false;

export function getPostHogServer(): PostHog | null {
  if (posthogServer) return posthogServer;

  const apiKey =
    process.env.NEXT_PUBLIC_POSTHOG_KEY ||
    process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN;

  if (!apiKey) {
    if (process.env.NODE_ENV !== "production" && !warnedMissingKey) {
      warnedMissingKey = true;
      console.warn(
        "NEXT_PUBLIC_POSTHOG_KEY variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once NEXT_PUBLIC_POSTHOG_KEY is configured"
      );
    }
    return null;
  }

  posthogServer = new PostHog(apiKey, {
    host: process.env.NEXT_PUBLIC_POSTHOG_HOST || "https://us.i.posthog.com",
    flushAt: 1,
    flushInterval: 0,
    enableExceptionAutocapture: process.env.NEXT_RUNTIME === "nodejs",
  });

  return posthogServer;
}
