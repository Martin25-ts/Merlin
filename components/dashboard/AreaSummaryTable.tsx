"use client";

import { useMemo } from "react";
import { buildAreaSummary } from "@/lib/analytics/areaAnalytics";
import { formatCurrency, formatNumber, formatPercent } from "@/lib/formatters";
import { useDashboardStore } from "@/store/dashboardStore";

export function AreaSummaryTable() {
  const areas = useDashboardStore((state) => state.areas);
  const merchants = useDashboardStore((state) => state.merchants);
  const targets = useDashboardStore((state) => state.targets);
  const rows = useMemo(() => buildAreaSummary(areas, merchants, targets), [areas, merchants, targets]);
  const selectAreaByName = useDashboardStore((state) => state.selectAreaByName);
  const totals = rows.reduce(
    (acc, row) => ({
      totalMerchant: acc.totalMerchant + row.totalMerchant,
      totalLvm: acc.totalLvm + row.totalLvm,
      totalNonLvm: acc.totalNonLvm + row.totalNonLvm,
      qrUsers: acc.qrUsers + row.qrUsers,
      dongleUsers: acc.dongleUsers + row.dongleUsers,
      edcUsers: acc.edcUsers + row.edcUsers
    }),
    { totalMerchant: 0, totalLvm: 0, totalNonLvm: 0, qrUsers: 0, dongleUsers: 0, edcUsers: 0 }
  );
  const cpaValues = rows.map((row) => row.averageCpa).filter((value): value is number => value !== null);
  const averageCpa = cpaValues.length ? cpaValues.reduce((sum, value) => sum + value, 0) / cpaValues.length : null;

  return (
    <section className="card overflow-hidden">
      <div className="border-b border-slate-100 px-4 py-3">
        <h2 className="text-sm font-black text-slate-950">Area Summary</h2>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500">
            <tr>
              {["Area", "Total Merchant", "LVM", "Non LVM", "Coverage", "QR Users", "Dongle Users", "EDC Users", "Average CPA"].map((header) => (
                <th className="px-4 py-3 font-bold" key={header}>{header}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {rows.map((row) => (
              <tr className="cursor-pointer transition hover:bg-blue-50/60" key={row.areaName} onClick={() => selectAreaByName(row.areaName, row.areaId)}>
                <td className="px-4 py-3 font-semibold text-slate-900">{row.areaName}</td>
                <td className="px-4 py-3">{formatNumber(row.totalMerchant)}</td>
                <td className="px-4 py-3">{formatNumber(row.totalLvm)}</td>
                <td className="px-4 py-3">{formatNumber(row.totalNonLvm)}</td>
                <td className="px-4 py-3">{formatPercent(row.coverage)}</td>
                <td className="px-4 py-3">{formatNumber(row.qrUsers)}</td>
                <td className="px-4 py-3">{formatNumber(row.dongleUsers)}</td>
                <td className="px-4 py-3">{formatNumber(row.edcUsers)}</td>
                <td className="px-4 py-3">{formatCurrency(row.averageCpa)}</td>
              </tr>
            ))}
            <tr className="bg-slate-950 font-bold text-white">
              <td className="px-4 py-3">TOTAL</td>
              <td className="px-4 py-3">{formatNumber(totals.totalMerchant)}</td>
              <td className="px-4 py-3">{formatNumber(totals.totalLvm)}</td>
              <td className="px-4 py-3">{formatNumber(totals.totalNonLvm)}</td>
              <td className="px-4 py-3">{formatPercent(totals.totalMerchant ? (totals.totalLvm / totals.totalMerchant) * 100 : 0)}</td>
              <td className="px-4 py-3">{formatNumber(totals.qrUsers)}</td>
              <td className="px-4 py-3">{formatNumber(totals.dongleUsers)}</td>
              <td className="px-4 py-3">{formatNumber(totals.edcUsers)}</td>
              <td className="px-4 py-3">{formatCurrency(averageCpa)}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
}
