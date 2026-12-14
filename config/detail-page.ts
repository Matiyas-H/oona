// The shape of a use-case page (config/use-cases.ts) and a product page
// (config/product.ts): both render through components/redesign/detail-page.tsx.

export type DetailIcon =
  | "book"
  | "calendar"
  | "transfer"
  | "languages"
  | "clipboard"
  | "bell"
  | "list"
  | "retry"
  | "voicemail"
  | "report"
  | "message"
  | "route"
  | "keypad"
  | "outbound"
  | "incoming"
  | "alert"
  | "checks"
  | "gauge"
  | "database"
  | "cpu"
  | "layers"
  | "key"
  | "code"
  | "plug"
  | "lock"
  | "app"
  | "file"
  | "search"
  | "flask"
  | "phone"
  | "shield"
  | "eye"
  | "webhook"
  | "users"
  | "mic";

export type DetailPage = {
  slug: string;
  /** Short name, for the nav and links. */
  name: string;
  /** One line under the name in the nav and the overview. */
  tagline: string;
  metaTitle: string;
  description: string;
  title: string;
  intro: string;
  does: { icon: DetailIcon; title: string; body: string }[];
  steps: { title: string; body: string }[];
  docs: { label: string; href: string }[];
  faq: { question: string; answer: string }[];
};
