import { DateTime } from 'luxon';

export function formatDate(isoDate?: string): string {
  if (!isoDate) return '—';
  const dt = DateTime.fromISO(isoDate);
  return dt.isValid ? dt.toFormat('dd MMM yyyy') : '—';
}

export function toISODate(date: Date): string {
  return DateTime.fromJSDate(date).toISODate() ?? '';
}

export function calculateAge(isoDate?: string): number | null {
  if (!isoDate) return null;
  const dt = DateTime.fromISO(isoDate);
  if (!dt.isValid) return null;
  return Math.floor(DateTime.now().diff(dt, 'years').years);
}

export function isValidISODate(value: string): boolean {
  return DateTime.fromISO(value).isValid;
}
