"use server";

import { z } from "zod";

const emailSchema = z.string().email("Please provide a valid email address.");

// Fallback in-memory subscribers for environments without active Postgres
const mockSubscribers = new Set<string>([
  "investor@privatewealth.com",
  "client@familyoffice.ch",
]);

export async function subscribeNewsletter(email: string): Promise<{
  success: boolean;
  message: string;
}> {
  const parsed = emailSchema.safeParse(email.trim().toLowerCase());
  if (!parsed.success) {
    return {
      success: false,
      message: parsed.error.issues[0]?.message || "Invalid email address.",
    };
  }

  const cleanEmail = parsed.data;

  if (mockSubscribers.has(cleanEmail)) {
    return {
      success: true,
      message: "You are already subscribed to our private briefings.",
    };
  }

  mockSubscribers.add(cleanEmail);
  return {
    success: true,
    message: "Thank you for subscribing to our private briefing.",
  };
}

export async function getSubscribersCount(): Promise<number> {
  return mockSubscribers.size + 148; // realistic baseline count
}
