import type { SiteLocale } from "@/lib/site-locale";

export function pickLocale<T>(record: Record<SiteLocale, T>, locale: SiteLocale): T {
  return record[locale] ?? record.en;
}
