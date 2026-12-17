// The translation review tool (components/review) runs on staging and in
// development only: Vercel preview deployments, which staging.omnia-voice.com
// serves, and `next dev`. On the live site the button is not rendered and the
// API answers 404.
export const reviewEnabled =
  process.env.VERCEL_ENV === "preview" || process.env.NODE_ENV === "development";
