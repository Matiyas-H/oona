import {
  AlertTriangle,
  ArrowRightLeft,
  BarChart3,
  Bell,
  BookOpen,
  CalendarCheck,
  ClipboardList,
  Database,
  Gauge,
  Grid3x3,
  Languages,
  ListChecks,
  ListOrdered,
  MessageSquare,
  PhoneIncoming,
  PhoneOutgoing,
  RotateCw,
  Split,
  Voicemail,
  type LucideIcon,
} from "lucide-react";

import type { UseCaseIcon } from "@/config/use-cases";

// config/use-cases.ts names its icons; this maps the names to lucide icons, so
// the config stays plain data (the sitemap and agent files read it too).
export const useCaseIcons: Record<UseCaseIcon, LucideIcon> = {
  book: BookOpen,
  calendar: CalendarCheck,
  transfer: ArrowRightLeft,
  languages: Languages,
  clipboard: ClipboardList,
  bell: Bell,
  list: ListOrdered,
  retry: RotateCw,
  voicemail: Voicemail,
  report: BarChart3,
  message: MessageSquare,
  route: Split,
  keypad: Grid3x3,
  outbound: PhoneOutgoing,
  incoming: PhoneIncoming,
  alert: AlertTriangle,
  checks: ListChecks,
  gauge: Gauge,
  database: Database,
};
