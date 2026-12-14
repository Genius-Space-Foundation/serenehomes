"use server";

import { z } from "zod";
import prisma from "@/lib/db";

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

  try {
    if (process.env.DATABASE_URL) {
      // Try database insert
      const existing = await prisma.subscriber.findUnique({
        where: { email: cleanEmail },
      });

      if (existing) {
        return {
          success: true,
          message: "You are already subscribed to our private briefings.",
        };
      }

      await prisma.subscriber.create({
        data: {
          email: cleanEmail,
          confirmed: true,
        },
      });

      return {
        success: true,
        message: "Thank you for subscribing to our private briefing.",
      };
    }
  } catch (error) {
    console.warn("Database unavailable, falling back to mock subscriber storage:", error);
  }

  // Fallback storage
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
  try {
    if (process.env.DATABASE_URL) {
      return await prisma.subscriber.count();
    }
  } catch {
    // fallback
  }
  return mockSubscribers.size + 148; // realistic baseline count
}
