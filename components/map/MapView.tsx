"use client";

import L from "leaflet";
import { useEffect, useMemo } from "react";
import { MapContainer, Marker, Popup, TileLayer, useMap } from "react-leaflet";
import { AreaPolygon } from "@/components/map/AreaPolygon";
import { MapLegend } from "@/components/map/MapLegend";
import { MerchantMarker } from "@/components/map/MerchantMarker";
import { useDashboardStore } from "@/store/dashboardStore";
import type { Merchant } from "@/types";

function FocusMerchant({ merchant }: { merchant: Merchant | null }) {
  const map = useMap();

  useEffect(() => {
    if (merchant) {
      map.flyTo([merchant.latitude, merchant.longitude], 18, { duration: 0.7 });
    }
  }, [map, merchant]);

  return null;
}

export function MapView() {
  const branch = useDashboardStore((state) => state.branch);
  const areas = useDashboardStore((state) => state.areas);
  const allMerchants = useDashboardStore((state) => state.merchants);
  const statusFilter = useDashboardStore((state) => state.statusFilter);
  const deviceFilter = useDashboardStore((state) => state.deviceFilter);
  const areaFilter = useDashboardStore((state) => state.areaFilter);
  const searchQuery = useDashboardStore((state) => state.searchQuery);
  const selectedMerchant = useDashboardStore((state) => state.selectedMerchant);
  const focusMerchant = useDashboardStore((state) => state.focusMerchant);
  const selectMerchant = useDashboardStore((state) => state.selectMerchant);
  const selectAreaByName = useDashboardStore((state) => state.selectAreaByName);
  const merchants = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return allMerchants.filter((merchant) => {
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
  }, [allMerchants, areaFilter, deviceFilter, searchQuery, statusFilter]);

  const branchIcon = useMemo(
    () =>
      L.divIcon({
        className: "",
        html: `<div class="branch-marker">B</div>`,
        iconSize: [28, 28],
        iconAnchor: [14, 14]
      }),
    []
  );

  if (!branch) {
    return <div className="grid h-full place-items-center text-sm text-slate-500">Memuat konfigurasi area...</div>;
  }

  return (
    <div className="relative h-full">
      <MapContainer center={branch.center} className="z-0 h-full" scrollWheelZoom zoom={branch.zoom}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Marker icon={branchIcon} position={branch.marker}>
          <Popup>
            <div className="text-sm">
              <div className="font-bold">{branch.name}</div>
              <div>Branch Code: {branch.code}</div>
            </div>
          </Popup>
        </Marker>
        {areas.map((area) => (
          <AreaPolygon area={area} key={area.id} onSelect={(value) => selectAreaByName(value.name, value.id)} />
        ))}
        {merchants.map((merchant) => (
          <MerchantMarker
            key={`${merchant.merchantName}-${merchant.latitude}-${merchant.longitude}`}
            merchant={merchant}
            onSelect={selectMerchant}
            selected={selectedMerchant?.merchantName === merchant.merchantName}
          />
        ))}
        <FocusMerchant merchant={focusMerchant} />
      </MapContainer>
      <MapLegend areas={areas} />
    </div>
  );
}
