import { BarChart3, BookOpen, LayoutDashboard, MapPinned, UploadCloud } from "lucide-react";

const menus = [
  { label: "Dashboard", icon: LayoutDashboard, active: true },
  // { label: "Ranking", icon: BarChart3 },
  // { label: "Area Analytics", icon: MapPinned },
  // { label: "Upload Data", icon: UploadCloud },
  // { label: "Panduan", icon: BookOpen }
];

export function AppSidebar() {
  return (
    <aside className="hidden min-h-screen bg-[#081c34] p-4 text-white lg:flex lg:flex-col">
      <div className="border-b border-white/10 pb-5">
        <div className="text-2xl font-black tracking-[0.12em]">MERLIN</div>
        <div className="mt-1 text-xs font-medium text-blue-100">Merchant Livin Intelligence</div>
      </div>
      <nav className="mt-5 space-y-1">
        {menus.map((item) => (
          <button
            className={`focus-ring flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-left text-sm transition ${
              item.active ? "bg-blue-600 text-white shadow-lg shadow-blue-950/30" : "text-slate-300 hover:bg-white/10 hover:text-white"
            }`}
            key={item.label}
            type="button"
          >
            <item.icon aria-hidden className="h-4 w-4" />
            {item.label}
          </button>
        ))}
      </nav>
      <div className="mt-auto rounded-md border border-white/10 bg-white/5 p-4">
        <div className="text-sm font-bold">Tentang MERLIN</div>
        <p className="mt-2 text-xs leading-5 text-slate-300">
          MERLIN adalah dashboard internal untuk pemetaan dan analisis merchant Livin&apos; Merchant di area prioritas cabang.
        </p>
        <div className="mt-4 text-xs text-slate-400">© 2025 MERLIN</div>
        <div className="text-xs text-slate-400">All rights reserved</div>
      </div>
    </aside>
  );
}
