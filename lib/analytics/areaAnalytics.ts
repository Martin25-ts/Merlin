import type { AreaAnalytics, AreaConfig, Merchant, Target } from "@/types";

const achievement = (actual: number, target?: number) => {
  if (!target) return null;
  return (actual / target) * 100;
};

const average = (values: number[]) => {
  if (values.length === 0) return null;
  return values.reduce((sum, value) => sum + value, 0) / values.length;
};

export function buildAreaAnalytics(areaName: string, areaId: number | "outside", merchants: Merchant[], targets: Target[]): AreaAnalytics {
  const areaMerchants = merchants.filter((merchant) => merchant.areaName === areaName);
  const lvmMerchants = areaMerchants.filter((merchant) => merchant.isLvm);
  const target = typeof areaId === "number" ? targets.find((item) => item.area === areaName || item.area === `Area ${areaId}`) : undefined;
  const actualEdc = areaMerchants.filter((merchant) => merchant.edc).length;
  const actualKur = areaMerchants.filter((merchant) => merchant.kur).length;
  const actualMtr = areaMerchants.filter((merchant) => merchant.mtr).length;
  const values = [
    achievement(lvmMerchants.length, target?.targetLvm),
    achievement(actualEdc, target?.targetEdc),
    achievement(actualKur, target?.targetKur),
    achievement(actualMtr, target?.targetMtr)
  ].filter((value): value is number => value !== null);

  return {
    areaId,
    areaName,
    totalMerchant: areaMerchants.length,
    totalLvm: lvmMerchants.length,
    totalNonLvm: areaMerchants.filter((merchant) => merchant.isNonLvm).length,
    coverage: areaMerchants.length ? (lvmMerchants.length / areaMerchants.length) * 100 : 0,
    averageCpa: average(lvmMerchants.map((merchant) => merchant.cpa).filter((cpa) => cpa > 0)),
    qrUsers: areaMerchants.filter((merchant) => merchant.qr).length,
    dongleUsers: areaMerchants.filter((merchant) => merchant.dongle).length,
    edcUsers: actualEdc,
    tabunganUsers: areaMerchants.filter((merchant) => merchant.tabungan).length,
    mtrUsers: actualMtr,
    kurUsers: actualKur,
    target,
    achievements: target
      ? {
          lvm: achievement(lvmMerchants.length, target.targetLvm),
          edc: achievement(actualEdc, target.targetEdc),
          kur: achievement(actualKur, target.targetKur),
          mtr: achievement(actualMtr, target.targetMtr),
          overall: values.length ? average(values) : null
        }
      : undefined
  };
}

export function buildAreaSummary(areas: AreaConfig[], merchants: Merchant[], targets: Target[]) {
  return areas.map((area) => buildAreaAnalytics(area.name, area.id, merchants, targets));
}
