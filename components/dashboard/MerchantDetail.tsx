"use client";

import { ExternalLink, MapPin } from "lucide-react";
import { emptyText, formatCurrency, formatDateOnly, formatNumber } from "@/lib/formatters";
import { googleMapsUrl } from "@/lib/maps";
import { useDashboardStore } from "@/store/dashboardStore";
import type { Merchant } from "@/types";

const YesNo = ({ value }: { value: boolean }) => (
  <span className={`rounded-full px-2 py-0.5 text-xs font-bold ${value ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-500"}`}>
    {value ? "Yes" : "No"}
  </span>
);

const Row = ({ label, value }: { label: string; value: React.ReactNode }) => (
  <div className="flex items-start justify-between gap-3 border-b border-slate-100 py-2 text-sm">
    <span className="text-slate-500">{label}</span>
    <span className="max-w-[190px] text-right font-semibold text-slate-900">{value}</span>
  </div>
);

export function MerchantDetail({ merchant }: { merchant: Merchant }) {
  const focusOnMerchant = useDashboardStore((state) => state.focusOnMerchant);

  return (
    <div className="p-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-xs font-bold uppercase text-blue-700">Merchant Detail</div>
          <h2 className="mt-1 text-lg font-black text-slate-950">{merchant.merchantName}</h2>
          <div className="mt-2 inline-flex rounded-full bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-700">{merchant.lvmStatus}</div>
        </div>
        <div className="flex shrink-0 gap-2">
          <button className="focus-ring rounded-md bg-blue-600 p-2 text-white transition hover:bg-blue-700" onClick={() => focusOnMerchant(merchant)} title="Lihat di Peta" type="button">
            <MapPin className="h-4 w-4" />
          </button>
          <a
            className="focus-ring rounded-md border border-slate-200 bg-white p-2 text-slate-700 transition hover:bg-slate-50"
            href={googleMapsUrl(merchant)}
            rel="noreferrer"
            target="_blank"
            title="Buka di Google Maps"
          >
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>
      </div>

      <Section title="Merchant Information">
        <Row label="Address" value={emptyText(merchant.address)} />
        <Row
          label="Google Maps"
          value={
            <a className="inline-flex items-center gap-1 text-blue-700 hover:text-blue-800" href={googleMapsUrl(merchant)} rel="noreferrer" target="_blank">
              Open Maps
              <ExternalLink className="h-3 w-3" />
            </a>
          }
        />
        <Row label="Category" value={emptyText(merchant.category)} />
        <Row label="Area" value={merchant.areaName} />
        <Row label="Merchant ID" value={emptyText(merchant.merchantId)} />
        <Row label="Account Number" value={emptyText(merchant.accountNumber)} />
        <Row label="Join Date" value={formatDateOnly(merchant.joinDate)} />
        <Row label="Notes" value={emptyText(merchant.notes)} />
      </Section>

      <Section title="Holding Products">
        <Row label="Tabungan" value={<YesNo value={merchant.tabungan} />} />
        <Row label="MTR" value={<YesNo value={merchant.mtr} />} />
        <Row label="KUR" value={<YesNo value={merchant.kur} />} />
      </Section>

      <Section title="Device / Payment Products">
        <Row label="QR" value={<YesNo value={merchant.qr} />} />
        <Row label="QR Transaction 30 Days" value={formatNumber(merchant.qrTransaction30d)} />
        <Row label="Dongle" value={<YesNo value={merchant.dongle} />} />
        <Row label="Dongle Transaction 30 Days" value={formatNumber(merchant.dongleTransaction30d)} />
        <Row label="EDC" value={<YesNo value={merchant.edc} />} />
        <Row label="EDC Transaction 30 Days" value={formatNumber(merchant.edcTransaction30d)} />
      </Section>

      <Section title="Performance">
        <Row label="Sales Volume 30 Days" value={formatCurrency(merchant.salesVolume30d)} />
        <Row label="Frequency 30 Days" value={formatNumber(merchant.frequency30d)} />
        <Row label="Average Balance" value={formatCurrency(merchant.avgBalance)} />
        <Row label="End Balance" value={formatCurrency(merchant.endBalance)} />
        <Row label="CPA" value={formatCurrency(merchant.cpa)} />
      </Section>

      <Section title="Google Reputation / Prospect Potential">
        <Row label="Rating" value={merchant.rating.toFixed(1)} />
        <Row label="Review Count" value={formatNumber(merchant.reviewCount)} />
      </Section>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-5">
      <h3 className="text-xs font-black uppercase text-slate-500">{title}</h3>
      <div className="mt-2">{children}</div>
    </section>
  );
}
