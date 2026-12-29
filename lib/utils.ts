import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

// Merges conditional Tailwind utility classes while resolving conflicts predictably;
// kept in one helper so UI wrappers stay clean across Astryx and React Bits components.
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
