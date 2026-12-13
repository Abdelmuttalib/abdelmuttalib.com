import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getCompanyLogoName(companyName: string): string {
  const cs: Record<string, string> = {
    "Invix Technology": "invix-logo-white.jpg",
    MedHyve: "medhyve.png",
    "Happy Season": "happy-season.svg",
  };

  return cs[companyName as unknown as any] || "default-logo.png";
}
