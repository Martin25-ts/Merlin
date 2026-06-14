"use client";

import { formatCurrency, formatNumber, formatPercent } from "@/lib/formatters";
import type { AreaAnalytics } from "@/types";

const Row = ({ label, value }: { label: string; value: React.ReactNode }) => (
  <div className="flex items-center justify-between gap-3 border-b border-slate-100 py-2 text-sm">
    <span className="text-slate-500">{label}</span>
    <span className="font-semibold text-slate-900">{value}</span>
  </div>
);

export function AreaAnalyticsDetail({ analytics }: { analytics: AreaAnalytics }) {
  return (
    <div className="p-4">
      <div className="text-xs font-bold uppercase text-blue-700">Area Analytics Detail</div>
      <h2 className="mt-1 text-lg font-black text-slate-950">{analytics.areaName}</h2>

      <section className="mt-5">
        <Row label="Total Merchant" value={formatNumber(analytics.totalMerchant)} />
        <Row label="Total LVM" value={formatNumber(analytics.totalLvm)} />
        <Row label="Total Non LVM" value={formatNumber(analytics.totalNonLvm)} />
        <Row label="Coverage %" value={formatPercent(analytics.coverage)} />
        <Row label="Average CPA" value={formatCurrency(analytics.averageCpa)} />
        <Row label="QR Users" value={formatNumber(analytics.qrUsers)} />
        <Row label="Dongle Users" value={formatNumber(analytics.dongleUsers)} />
        <Row label="EDC Users" value={formatNumber(analytics.edcUsers)} />
        <Row label="Tabungan Users" value={formatNumber(analytics.tabunganUsers)} />
        <Row label="MTR Users" value={formatNumber(analytics.mtrUsers)} />
        <Row label="KUR Users" value={formatNumber(analytics.kurUsers)} />
      </section>

      <section className="mt-5">
        <h3 className="text-xs font-black uppercase text-slate-500">Target Achievement</h3>
        {analytics.target && analytics.achievements ? (
          <div className="mt-2">
            <Row label="Target LVM" value={formatNumber(analytics.target.targetLvm)} />
            <Row label="Actual LVM" value={formatNumber(analytics.totalLvm)} />
            <Row label="LVM Achievement %" value={formatPercent(analytics.achievements.lvm)} />
            <Row label="Target EDC" value={formatNumber(analytics.target.targetEdc)} />
            <Row label="Actual EDC" value={formatNumber(analytics.edcUsers)} />
            <Row label="EDC Achievement %" value={formatPercent(analytics.achievements.edc)} />
            <Row label="Target KUR" value={formatNumber(analytics.target.targetKur)} />
            <Row label="Actual KUR" value={formatNumber(analytics.kurUsers)} />
            <Row label="KUR Achievement %" value={formatPercent(analytics.achievements.kur)} />
            <Row label="Target MTR" value={formatNumber(analytics.target.targetMtr)} />
            <Row label="Actual MTR" value={formatNumber(analytics.mtrUsers)} />
            <Row label="MTR Achievement %" value={formatPercent(analytics.achievements.mtr)} />
            <Row label="Overall Achievement %" value={formatPercent(analytics.achievements.overall)} />
          </div>
        ) : (
          <div className="mt-3 rounded-md bg-slate-100 px-3 py-2 text-sm font-semibold text-slate-600">Target data unavailable</div>
        )}
      </section>
    </div>
  );
}
