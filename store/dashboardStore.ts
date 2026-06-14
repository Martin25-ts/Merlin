"use client";

import { create } from "zustand";
import { buildAreaAnalytics, buildAreaSummary } from "@/lib/analytics/areaAnalytics";
import { calculateKpis } from "@/lib/analytics/kpi";
import { topProspectMerchants, topValueMerchants } from "@/lib/analytics/ranking";
import { parseExcel } from "@/lib/excel/parseExcel";
import { clearDataset, loadDataset, saveDataset } from "@/lib/storage/indexedDb";
import type {
  AreaAnalytics,
  AreaConfig,
  AreasFile,
  BranchConfig,
  DeviceFilter,
  KPIStats,
  Merchant,
  RankingItem,
  StatusFilter,
  Target,
  UploadMetadata,
  ValidationError
} from "@/types";

interface DashboardState {
  areasFile: AreasFile | null;
  branch: BranchConfig | null;
  areas: AreaConfig[];
  merchants: Merchant[];
  targets: Target[];
  selectedMerchant: Merchant | null;
  selectedArea: AreaAnalytics | null;
  statusFilter: StatusFilter;
  deviceFilter: DeviceFilter;
  areaFilter: string;
  searchQuery: string;
  uploadMetadata: UploadMetadata | null;
  validationErrors: ValidationError[];
  excelBuffer: ArrayBuffer | null;
  loading: boolean;
  focusMerchant: Merchant | null;
  loadInitialData: () => Promise<void>;
  uploadExcel: (file: File) => Promise<void>;
  downloadBuffer: () => ArrayBuffer | null;
  clearData: () => Promise<void>;
  setStatusFilter: (value: StatusFilter) => void;
  setDeviceFilter: (value: DeviceFilter) => void;
  setAreaFilter: (value: string) => void;
  setSearchQuery: (value: string) => void;
  selectMerchant: (merchant: Merchant | null) => void;
  selectAreaByName: (areaName: string, areaId: number | "outside") => void;
  focusOnMerchant: (merchant: Merchant) => void;
}

export const useDashboardStore = create<DashboardState>((set, get) => ({
  areasFile: null,
  branch: null,
  areas: [],
  merchants: [],
  targets: [],
  selectedMerchant: null,
  selectedArea: null,
  statusFilter: "All",
  deviceFilter: "All",
  areaFilter: "All Areas",
  searchQuery: "",
  uploadMetadata: null,
  validationErrors: [],
  excelBuffer: null,
  loading: true,
  focusMerchant: null,

  loadInitialData: async () => {
    set({ loading: true });
    const areasFile = (await fetch("/data/areas.json").then((response) => response.json())) as AreasFile;
    let stored = null;
    try {
      stored = await loadDataset();
    } catch (error) {
      console.warn("MERLIN IndexedDB load failed; continuing with empty state.", error);
    }
    if (stored) {
      set({
        areasFile,
        branch: stored.branch,
        areas: areasFile.areas,
        merchants: stored.merchants,
        targets: stored.targets,
        uploadMetadata: stored.metadata,
        excelBuffer: stored.fileBuffer,
        loading: false
      });
      return;
    }

    set({
      areasFile,
      branch: areasFile.branch,
      areas: areasFile.areas,
      merchants: [],
      targets: [],
      uploadMetadata: null,
      excelBuffer: null,
      loading: false
    });
  },

  uploadExcel: async (file: File) => {
    const { areas, areasFile } = get();
    set({ loading: true, validationErrors: [] });
    const result = await parseExcel(file, areas);
    if (!result.parsed) {
      set({ validationErrors: result.errors, loading: false });
      return;
    }

    const branch: BranchConfig = {
      ...(areasFile?.branch ?? {
        code: result.parsed.branch.code,
        name: result.parsed.branch.name,
        center: [0, 0],
        marker: [0, 0],
        zoom: 15
      }),
      code: result.parsed.branch.code,
      name: result.parsed.branch.name,
      updateDate: result.parsed.branch.updateDate
    };
    const metadata: UploadMetadata = {
      fileName: file.name,
      uploadedAt: new Date().toISOString(),
      updateDate: result.parsed.branch.updateDate
    };

    try {
      await saveDataset({
        branch,
        merchants: result.parsed.merchants,
        targets: result.parsed.targets,
        metadata,
        fileBuffer: result.buffer
      });
    } catch (error) {
      console.warn("MERLIN IndexedDB save failed; dashboard will keep data for this session only.", error);
    }

    set({
      branch,
      merchants: result.parsed.merchants,
      targets: result.parsed.targets,
      uploadMetadata: metadata,
      excelBuffer: result.buffer,
      validationErrors: [],
      selectedMerchant: null,
      selectedArea: null,
      loading: false
    });
  },

  downloadBuffer: () => get().excelBuffer,

  clearData: async () => {
    try {
      await clearDataset();
    } catch (error) {
      console.warn("MERLIN IndexedDB clear failed.", error);
    }
    const areasFile = get().areasFile;
    set({
      branch: areasFile?.branch ?? null,
      merchants: [],
      targets: [],
      uploadMetadata: null,
      excelBuffer: null,
      validationErrors: [],
      selectedMerchant: null,
      selectedArea: null
    });
  },

  setStatusFilter: (value) => set({ statusFilter: value }),
  setDeviceFilter: (value) => set({ deviceFilter: value }),
  setAreaFilter: (value) => set({ areaFilter: value }),
  setSearchQuery: (value) => set({ searchQuery: value }),
  selectMerchant: (merchant) => set({ selectedMerchant: merchant, selectedArea: null }),
  selectAreaByName: (areaName, areaId) => {
    const state = get();
    set({
      selectedArea: buildAreaAnalytics(areaName, areaId, state.merchants, state.targets),
      selectedMerchant: null
    });
  },
  focusOnMerchant: (merchant) => set({ focusMerchant: merchant, selectedMerchant: merchant, selectedArea: null })
}));

export const selectFilteredMerchants = (state: DashboardState) => {
  const query = state.searchQuery.trim().toLowerCase();
  return state.merchants.filter((merchant) => {
    const matchesArea = state.areaFilter === "All Areas" || merchant.areaName === state.areaFilter;
    const matchesStatus = state.statusFilter === "All" || merchant.lvmStatus === state.statusFilter;
    const matchesDevice =
      state.deviceFilter === "All" ||
      (state.deviceFilter === "QR" && merchant.qr) ||
      (state.deviceFilter === "Dongle" && merchant.dongle) ||
      (state.deviceFilter === "EDC" && merchant.edc);
    const matchesSearch =
      !query ||
      merchant.merchantName.toLowerCase().includes(query) ||
      merchant.category.toLowerCase().includes(query) ||
      merchant.address.toLowerCase().includes(query);

    return matchesArea && matchesStatus && matchesDevice && matchesSearch;
  });
};

export const selectKpis = (state: DashboardState): KPIStats => calculateKpis(state.merchants);
export const selectAreaSummary = (state: DashboardState): AreaAnalytics[] => buildAreaSummary(state.areas, state.merchants, state.targets);
export const selectTopValue = (state: DashboardState): RankingItem[] => topValueMerchants(selectFilteredMerchants(state));
export const selectTopProspect = (state: DashboardState): RankingItem[] => topProspectMerchants(selectFilteredMerchants(state));
