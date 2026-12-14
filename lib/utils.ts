import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

// Runs in the browser too: keep it free of server-only imports such as
// env.mjs, which would ship zod and the env schema to every page.
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
