import { addDays, format, isValid, parseISO } from "date-fns";

/** Calendar dates are kept as "yyyy-MM-dd" in the visitor's own time zone. */
export function toIsoDate(date: Date): string {
  return format(date, "yyyy-MM-dd");
}

export function fromIsoDate(value: string): Date | undefined {
  const date = parseISO(value);
  return isValid(date) ? date : undefined;
}

export function addDaysToIso(value: string, days: number): string {
  const date = fromIsoDate(value);
  return date ? toIsoDate(addDays(date, days)) : value;
}

export function formatDate(value: string): string {
  const date = fromIsoDate(value);
  return date ? format(date, "d MMM yyyy") : value;
}
