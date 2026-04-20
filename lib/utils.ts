import { clsx, type ClassValue } from "clsx";

export function cn(...inputs: ClassValue[]): string {
  return clsx(inputs);
}

export function formatDays(days: number): string {
  if (days < 7) return `${days}d`;
  const weeks = Math.round((days / 7) * 10) / 10;
  return `${weeks}w`;
}

export function formatHours(hours: number): string {
  if (hours < 40) return `${hours}h`;
  const days = Math.round((hours / 8) * 10) / 10;
  return `${days}d`;
}
