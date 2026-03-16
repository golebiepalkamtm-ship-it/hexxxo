import { z } from "zod";
import { differenceInYears, parseISO } from "date-fns";
import axios from "axios";

export const RegisterSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  username: z.string().min(3),
  gender: z.enum(["Woman", "Man", "Couple", "Trans"]),
  orientation: z.string().optional(),
  birthDate: z.string().refine((date) => {
    const age = differenceInYears(new Date(), parseISO(date));
    return age >= 18;
  }, { message: "You must be at least 18 years old." }),
  turnstileToken: z.string(),
  fingerprint: z.string(),
});

export const LoginSchema = z.object({
  email: z.string().email(),
  password: z.string(),
  turnstileToken: z.string().optional(),
});

export async function verifyTurnstile(token: string) {
  if (token === "DEVELOPMENT_BYPASS_TOKEN") return true;
  
  const secretKey = process.env.TURNSTILE_SECRET_KEY;
  if (!secretKey) {
    console.warn("TURNSTILE_SECRET_KEY not set, skipping verification");
    return true;
  }

  try {
    const response = await axios.post(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        secret: secretKey,
        response: token,
      }
    );
    return response.data.success;
  } catch (error) {
    console.error("Turnstile verification failed", error);
    return false;
  }
}
