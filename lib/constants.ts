import type { DeviceFilter, MerchantStatus, StatusFilter } from "@/types";

export const MERCHANT_STATUSES: MerchantStatus[] = ["LVM Active", "LVM Inactive", "Non LVM"];
export const STATUS_FILTERS: StatusFilter[] = ["All", ...MERCHANT_STATUSES];
export const DEVICE_FILTERS: DeviceFilter[] = ["All", "QR", "Dongle", "EDC"];

export const FALLBACK_AREA_COLORS: Record<number, string> = {
  1: "#3B82F6",
  2: "#22C55E",
  3: "#F59E0B",
  4: "#A855F7",
  5: "#EC4899"
};

export const MERCHANT_HEADERS = [
  "merchant_name",
  "address",
  "latitude",
  "longitude",
  "category",
  "lvm_status",
  "rating",
  "review_count",
  "tabungan",
  "mtr",
  "kur",
  "qr",
  "dongle",
  "edc",
  "qr_transaction_30d",
  "dongle_transaction_30d",
  "edc_transaction_30d",
  "sales_volume_30d",
  "frequency_30d",
  "avg_balance",
  "end_balance",
  "cpa",
  "merchant_id",
  "account_number",
  "join_date",
  "notes"
] as const;

export const REQUIRED_MERCHANT_HEADERS = MERCHANT_HEADERS.slice(0, 22);

export const TARGET_HEADERS = ["area", "target_lvm", "target_edc", "target_kur", "target_mtr"] as const;

export const MARKER_COLORS: Record<MerchantStatus, string> = {
  "LVM Active": "#16A34A",
  "LVM Inactive": "#F97316",
  "Non LVM": "#DC2626"
};
