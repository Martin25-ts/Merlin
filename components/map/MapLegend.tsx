import { MARKER_COLORS } from "@/lib/constants";
import type { AreaConfig } from "@/types";

export function MapLegend({ areas }: { areas: AreaConfig[] }) {
  return (
    <div className="absolute bottom-4 left-4 z-[500] w-56 rounded-md border border-slate-200 bg-white/95 p-3 text-xs shadow-lg">
      <div className="font-black text-slate-950">Map Legend</div>
      <div className="mt-2 space-y-1.5">
        {Object.entries(MARKER_COLORS).map(([label, color]) => (
          <div className="flex items-center gap-2" key={label}>
            <span className="h-3 w-3 rounded-full" style={{ backgroundColor: color }} />
            <span>{label}</span>
          </div>
        ))}
      </div>
      <div className="mt-3 border-t border-slate-100 pt-2">
        {areas.map((area) => (
          <div className="mt-1 flex items-center gap-2" key={area.id}>
            <span className="h-3 w-3 rounded-sm" style={{ backgroundColor: area.color }} />
            <span className="truncate">{area.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
