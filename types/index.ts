export type MerchantStatus = "LVM Active" | "LVM Inactive" | "Non LVM";
export type AreaId = number | "outside";
export type DeviceFilter = "All" | "QR" | "Dongle" | "EDC";
export type StatusFilter = "All" | MerchantStatus;

export interface BranchConfig {
  code: string;
  name: string;
  center: [number, number];
  marker: [number, number];
  zoom: number;
  updateDate?: string;
}

export interface AreaConfig {
  id: number;
  name: string;
  color: string;
  polygon: [number, number][];
}

export interface AreasFile {
  branch: BranchConfig;
  areas: AreaConfig[];
}

export interface Merchant {
  merchantName: string;
  address: string;
  latitude: number;
  longitude: number;
  category: string;
  lvmStatus: MerchantStatus;
  rating: number;
  reviewCount: number;
  tabungan: boolean;
  mtr: boolean;
  kur: boolean;
  qr: boolean;
  dongle: boolean;
  edc: boolean;
  qrTransaction30d: number;
  dongleTransaction30d: number;
  edcTransaction30d: number;
  salesVolume30d: number;
  frequency30d: number;
  avgBalance: number;
  endBalance: number;
  cpa: number;
  merchantId?: string;
  accountNumber?: string;
  joinDate?: string;
  notes?: string;
  areaId: AreaId;
  areaName: string;
  isLvm: boolean;
  isNonLvm: boolean;
}

export interface Target {
  area: string;
  targetLvm: number;
  targetEdc: number;
  targetKur: number;
  targetMtr: number;
}

export interface KPIStats {
  totalMerchant: number;
  totalLvm: number;
  totalNonLvm: number;
  qrUsers: number;
  dongleUsers: number;
  edcUsers: number;
}

export interface AreaAnalytics {
  areaId: AreaId;
  areaName: string;
  totalMerchant: number;
  totalLvm: number;
  totalNonLvm: number;
  coverage: number | null;
  averageCpa: number | null;
  qrUsers: number;
  dongleUsers: number;
  edcUsers: number;
  tabunganUsers: number;
  mtrUsers: number;
  kurUsers: number;
  target?: Target;
  achievements?: {
    lvm: number | null;
    edc: number | null;
    kur: number | null;
    mtr: number | null;
    overall: number | null;
  };
}

export interface RankingItem {
  rank: number;
  merchant: Merchant;
  score: number;
}

export interface UploadMetadata {
  fileName: string;
  uploadedAt: string;
  updateDate?: string;
}

export interface ValidationError {
  sheet: string;
  row: number;
  column: string;
  message: string;
}

export interface ParsedWorkbook {
  branch: Pick<BranchConfig, "code" | "name"> & { updateDate: string };
  merchants: Merchant[];
  targets: Target[];
}
