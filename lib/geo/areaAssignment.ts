import type { AreaConfig, AreaId } from "@/types";
import { pointInPolygon } from "./pointInPolygon";

export function assignArea(latitude: number, longitude: number, areas: AreaConfig[]): { areaId: AreaId; areaName: string } {
  const sorted = [...areas].sort((a, b) => a.id - b.id);
  const match = sorted.find((area) => pointInPolygon([latitude, longitude], area.polygon));

  if (!match) {
    return { areaId: "outside", areaName: "Outside Area" };
  }

  return { areaId: match.id, areaName: match.name };
}
