"use client";

import L from "leaflet";
import { Marker, Popup, Tooltip } from "react-leaflet";
import { MARKER_COLORS } from "@/lib/constants";
import { formatCurrency, formatNumber } from "@/lib/formatters";
import { googleMapsUrl } from "@/lib/maps";
import type { Merchant } from "@/types";

export function MerchantMarker({
  merchant,
  selected,
  onSelect
}: {
  merchant: Merchant;
  selected: boolean;
  onSelect: (merchant: Merchant) => void;
}) {
  const color = MARKER_COLORS[merchant.lvmStatus];
  const icon = L.divIcon({
    className: "",
    html: `<div class="merchant-marker ${selected ? "is-selected" : ""}" style="background:${color}"></div>`,
    iconSize: selected ? [24, 24] : [18, 18],
    iconAnchor: selected ? [12, 12] : [9, 9]
  });

  return (
    <Marker eventHandlers={{ click: () => onSelect(merchant) }} icon={icon} position={[merchant.latitude, merchant.longitude]}>
      <Tooltip direction="top" offset={[0, -8]}>
        <div className="space-y-1 text-xs">
          <div className="font-bold">{merchant.merchantName}</div>
          <div>{merchant.category}</div>
          <div>{merchant.lvmStatus}</div>
          <div>Rating {merchant.rating.toFixed(1)} • {formatNumber(merchant.reviewCount)} reviews</div>
          <div>CPA {formatCurrency(merchant.cpa)}</div>
        </div>
      </Tooltip>
      <Popup>
        <div className="min-w-48 text-sm">
          <div className="font-bold">{merchant.merchantName}</div>
          <div className="text-slate-600">{merchant.address}</div>
          <div className="mt-2 flex gap-2">
            <button className="rounded-md bg-blue-600 px-3 py-1 text-xs font-bold text-white" onClick={() => onSelect(merchant)} type="button">
              View Detail
            </button>
            <a className="rounded-md border border-slate-200 px-3 py-1 text-xs font-bold text-slate-700" href={googleMapsUrl(merchant)} rel="noreferrer" target="_blank">
              Google Maps
            </a>
          </div>
        </div>
      </Popup>
    </Marker>
  );
}
