import { createOnRequestError } from "@posthog/next";
import { getPostHogServer } from "./lib/posthog-server";

export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    getPostHogServer();
  }
}

const posthogApiKey =
  process.env.NEXT_PUBLIC_POSTHOG_KEY ||
  process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN;

export const onRequestError = posthogApiKey
  ? createOnRequestError({
      apiKey: posthogApiKey,
      host: process.env.NEXT_PUBLIC_POSTHOG_HOST || "https://us.i.posthog.com",
    })
  : undefined;
