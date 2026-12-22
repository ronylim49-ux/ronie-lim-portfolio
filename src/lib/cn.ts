import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** Merge conditional class names and resolve Tailwind conflicts. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Join strings with an interpunct for compact meta lines. */
export function joinMeta(parts: Array<string | undefined | null>) {
  return parts.filter(Boolean).join(" · ");
}
