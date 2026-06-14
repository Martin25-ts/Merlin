"use client";

import { ExternalLink, MapPin } from "lucide-react";
import { useMemo } from "react";
import { topProspectMerchants, topValueMerchants } from "@/lib/analytics/ranking";
import { formatCurrency, formatNumber } from "@/lib/formatters";
import { googleMapsUrl } from "@/lib/maps";
import { useDashboardStore } from "@/store/dashboardStore";
import type { RankingItem } from "@/types";

export function RankingSection() {
  const merchants = useDashboardStore((state) => state.merchants);
  const statusFilter = useDashboardStore((state) => state.statusFilter);
  const deviceFilter = useDashboardStore((state) => state.deviceFilter);
  const areaFilter = useDashboardStore((state) => state.areaFilter);
  const searchQuery = useDashboardStore((state) => state.searchQuery);
  const filtered = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return merchants.filter((merchant) => {
      const matchesArea = areaFilter === "All Areas" || merchant.areaName === areaFilter;
      const matchesStatus = statusFilter === "All" || merchant.lvmStatus === statusFilter;
      const matchesDevice =
        deviceFilter === "All" ||
        (deviceFilter === "QR" && merchant.qr) ||
        (deviceFilter === "Dongle" && merchant.dongle) ||
        (deviceFilter === "EDC" && merchant.edc);
      const matchesSearch =
        !query ||
        merchant.merchantName.toLowerCase().includes(query) ||
        merchant.category.toLowerCase().includes(query) ||
        merchant.address.toLowerCase().includes(query);
      return matchesArea && matchesStatus && matchesDevice && matchesSearch;
    });
  }, [areaFilter, deviceFilter, merchants, searchQuery, statusFilter]);
  const topValue = useMemo(() => topValueMerchants(filtered), [filtered]);
  const topProspect = useMemo(() => topProspectMerchants(filtered), [filtered]);

  return (
    <section className="grid gap-4 xl:grid-cols-2">
      <RankingCard items={topValue} mode="value" title="Top Value Merchant (LVM)" />
      <RankingCard items={topProspect} mode="prospect" title="Top Prospect Merchant (Non LVM)" />
    </section>
  );
}

function RankingCard({ items, mode, title }: { items: RankingItem[]; mode: "value" | "prospect"; title: string }) {
  const focusOnMerchant = useDashboardStore((state) => state.focusOnMerchant);

  return (
    <div className="card overflow-hidden">
      <div className="border-b border-slate-100 px-4 py-3">
        <h2 className="text-sm font-black text-slate-950">{title}</h2>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[540px] text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500">
            <tr>
              <th className="px-3 py-3">Rank</th>
              <th className="px-3 py-3">Merchant</th>
              <th className="px-3 py-3">Area</th>
              <th className="px-3 py-3">{mode === "value" ? "CPA" : "Reviews"}</th>
              <th className="px-3 py-3">Rating</th>
              <th className="px-3 py-3">Score</th>
              <th className="px-3 py-3">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {items.length ? (
              items.map((item) => (
                <tr key={`${item.rank}-${item.merchant.merchantName}`} className="hover:bg-slate-50">
                  <td className="px-3 py-3 font-black text-blue-700">#{item.rank}</td>
                  <td className="px-3 py-3">
                    <div className="font-semibold text-slate-950">{item.merchant.merchantName}</div>
                    <div className="text-xs text-slate-500">{item.merchant.category}</div>
                  </td>
                  <td className="px-3 py-3">{item.merchant.areaName}</td>
                  <td className="px-3 py-3">{mode === "value" ? formatCurrency(item.merchant.cpa) : formatNumber(item.merchant.reviewCount)}</td>
                  <td className="px-3 py-3">{item.merchant.rating.toFixed(1)}</td>
                  <td className="px-3 py-3 font-semibold">{item.score.toFixed(2)}</td>
                  <td className="px-3 py-3">
                    <div className="flex gap-1">
                      <button className="focus-ring rounded-md p-2 text-blue-700 transition hover:bg-blue-50" onClick={() => focusOnMerchant(item.merchant)} title="Lihat di Peta" type="button">
                        <MapPin className="h-4 w-4" />
                      </button>
                      <a className="focus-ring rounded-md p-2 text-slate-700 transition hover:bg-slate-100" href={googleMapsUrl(item.merchant)} rel="noreferrer" target="_blank" title="Buka di Google Maps">
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td className="px-3 py-8 text-center text-slate-500" colSpan={7}>No ranking data</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
