import type { Merchant } from "@/types";

export function googleMapsUrl(merchant: Merchant) {
  const query = `${merchant.latitude},${merchant.longitude}`;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}
