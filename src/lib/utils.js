import { clsx } from "clsx";
import { twMerge } from "tailwind-merge"

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export async function fetchData(urlEndpoint) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_PATH}/${urlEndpoint}`)
  return await res.json()
}