import type { KPIStats, Merchant } from "@/types";

export function calculateKpis(merchants: Merchant[]): KPIStats {
  return {
    totalMerchant: merchants.length,
    totalLvm: merchants.filter((merchant) => merchant.isLvm).length,
    totalNonLvm: merchants.filter((merchant) => merchant.isNonLvm).length,
    qrUsers: merchants.filter((merchant) => merchant.qr).length,
    dongleUsers: merchants.filter((merchant) => merchant.dongle).length,
    edcUsers: merchants.filter((merchant) => merchant.edc).length
  };
}
