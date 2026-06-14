"use client";

import { Polygon, Tooltip } from "react-leaflet";
import type { AreaConfig } from "@/types";

function polygonCenter(polygon: [number, number][]): [number, number] {
  const sum = polygon.reduce((acc, point) => [acc[0] + point[0], acc[1] + point[1]], [0, 0]);
  return [sum[0] / polygon.length, sum[1] / polygon.length];
}

export function AreaPolygon({ area, onSelect }: { area: AreaConfig; onSelect: (area: AreaConfig) => void }) {
  return (
    <Polygon
      eventHandlers={{ click: () => onSelect(area) }}
      pathOptions={{ color: area.color, fillColor: area.color, fillOpacity: 0.18, opacity: 0.95, weight: 2 }}
      positions={area.polygon}
    >
      <Tooltip className="map-label" direction="center" permanent position={polygonCenter(area.polygon)}>
        {area.name}
      </Tooltip>
    </Polygon>
  );
}
