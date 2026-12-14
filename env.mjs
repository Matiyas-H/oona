import { createEnv } from "@t3-oss/env-nextjs";
import { z } from "zod";

// The environment variables the site reads. Everything else in the Vercel
// project belonged to the old dashboard and is unused here.
export const env = createEnv({
  server: {
    RESEND_API_KEY: z.string().min(1).optional(), // the contact form's email
    EMAIL_FROM: z.string().min(1).optional(),
    OMNIA_VOICE_API_KEY: z.string().min(1).optional(), // Luna's calls
  },
  client: {
    NEXT_PUBLIC_APP_URL: z.string().min(1),
    NEXT_PUBLIC_GOOGLE_ADS_ID: z.string().min(1).optional(),
  },
  runtimeEnv: {
    RESEND_API_KEY: process.env.RESEND_API_KEY,
    EMAIL_FROM: process.env.EMAIL_FROM,
    OMNIA_VOICE_API_KEY: process.env.OMNIA_VOICE_API_KEY,
    NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
    NEXT_PUBLIC_GOOGLE_ADS_ID: process.env.NEXT_PUBLIC_GOOGLE_ADS_ID,
  },
});
