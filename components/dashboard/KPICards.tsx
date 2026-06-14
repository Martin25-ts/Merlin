"use client";

import { CreditCard, Landmark, QrCode, RadioTower, Store, WalletCards } from "lucide-react";
import { useMemo } from "react";
import { calculateKpis } from "@/lib/analytics/kpi";
import { formatNumber, formatPercent } from "@/lib/formatters";
import { useDashboardStore } from "@/store/dashboardStore";

const configs = [
  { key: "totalMerchant", label: "Total Merchant", icon: Store, color: "text-blue-700", bg: "bg-blue-50" },
  { key: "totalLvm", label: "Total LVM", icon: Landmark, color: "text-emerald-700", bg: "bg-emerald-50" },
  { key: "totalNonLvm", label: "Total Non LVM", icon: WalletCards, color: "text-red-700", bg: "bg-red-50" },
  { key: "qrUsers", label: "QR Users", icon: QrCode, color: "text-cyan-700", bg: "bg-cyan-50" },
  { key: "dongleUsers", label: "Dongle Users", icon: RadioTower, color: "text-amber-700", bg: "bg-amber-50" },
  { key: "edcUsers", label: "EDC Users", icon: CreditCard, color: "text-violet-700", bg: "bg-violet-50" }
] as const;

export function KPICards() {
  const merchants = useDashboardStore((state) => state.merchants);
  const kpis = useMemo(() => calculateKpis(merchants), [merchants]);
  const total = kpis.totalMerchant;

  return (
    <section className="mb-4 grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
      {configs.map((item) => {
        const value = kpis[item.key];
        const Icon = item.icon;
        return (
          <div className="card p-4" key={item.key}>
            <div className="flex items-center justify-between gap-2">
              <div className="min-w-0 text-xs font-semibold text-slate-500">{item.label}</div>
              <div className={`grid h-9 w-9 shrink-0 place-items-center rounded-md ${item.bg} ${item.color}`}>
                <Icon className="h-4 w-4" />
              </div>
            </div>
            <div className="mt-3 text-2xl font-black text-slate-950">{formatNumber(value)}</div>
            <div className="mt-1 text-xs font-semibold text-slate-500">{formatPercent(total ? (value / total) * 100 : 0)} of total</div>
          </div>
        );
      })}
    </section>
  );
}
