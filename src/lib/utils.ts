import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * WAV utility — conflict-safe Tailwind class merger.
 * Every WAV component uses this exact pattern.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
