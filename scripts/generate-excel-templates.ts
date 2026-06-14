import fs from "node:fs";
import path from "node:path";
import * as XLSX from "xlsx";
import { MERCHANT_HEADERS, TARGET_HEADERS } from "../lib/constants";

const outputDir = path.join(process.cwd(), "public", "templates");
fs.mkdirSync(outputDir, { recursive: true });

const areas = JSON.parse(fs.readFileSync(path.join(process.cwd(), "public", "data", "areas.json"), "utf8"));

const template = XLSX.utils.book_new();
XLSX.utils.book_append_sheet(template, XLSX.utils.aoa_to_sheet([
  ["Key", "Value"],
  ["branch_code", areas.branch.code],
  ["branch_name", areas.branch.name],
  ["update_date", "2025-06-13"]
]), "CONFIG");
XLSX.utils.book_append_sheet(template, XLSX.utils.aoa_to_sheet([[...MERCHANT_HEADERS]]), "MERCHANT");
XLSX.utils.book_append_sheet(template, XLSX.utils.aoa_to_sheet([[...TARGET_HEADERS]]), "TARGET");
XLSX.writeFile(template, path.join(outputDir, "merchant_template.xlsx"), { compression: true });

const merchants = [
  ["Toko Jaya Priok", "Jl. Bawang Raya, Jakarta Utara", -6.1151, 106.8909, "Grocery", "LVM Active", 4.6, 120, "YA", "YA", "TIDAK", "YA", "TIDAK", "YA", 180, 0, 45, 18500000, 225, 31000000, 29500000, 420000, "M001", "000111222333", "2024-02-10", "Aktif transaksi QR"],
  ["Cafe Laut Biru", "Jl. Tanjung Priok, Jakarta Utara", -6.1178, 106.8844, "Cafe", "LVM Inactive", 4.2, 88, "YA", "TIDAK", "TIDAK", "YA", "YA", "TIDAK", 24, 12, 0, 5200000, 36, 12000000, 9500000, 180000, "M002", "000111222334", "2023-11-01", ""],
  ["Apotek Sehat Priok", "Jl. Pelabuhan, Jakarta Utara", -6.121, 106.8824, "Pharmacy", "Non LVM", 4.8, 310, "TIDAK", "TIDAK", "TIDAK", "TIDAK", "TIDAK", "TIDAK", 0, 0, 0, 0, 0, 0, 0, 0, "M003", "", "", "Prospek prioritas"],
  ["Warung Cemara", "Jl. Cemara Angin, Jakarta Utara", -6.1219, 106.9036, "Restaurant", "LVM Active", 4.5, 75, "YA", "TIDAK", "YA", "YA", "TIDAK", "TIDAK", 90, 0, 0, 9800000, 118, 18500000, 17700000, 260000, "M004", "000111222335", "2024-05-21", ""],
  ["Minimarket Mindi", "Jl. Mindi, Jakarta Utara", -6.1155, 106.9061, "Retail", "Non LVM", 4.7, 260, "TIDAK", "TIDAK", "TIDAK", "TIDAK", "TIDAK", "TIDAK", 0, 0, 0, 0, 0, 0, 0, 0, "M005", "", "", ""],
  ["Distributor Nusantara", "Kelapa Gading, Jakarta Utara", -6.1502, 106.9051, "Distributor", "LVM Active", 4.1, 64, "YA", "YA", "YA", "YA", "YA", "YA", 240, 80, 55, 42000000, 380, 62000000, 59000000, 760000, "M006", "000111222336", "2022-09-18", "Outside Area"]
];

const sample = XLSX.utils.book_new();
XLSX.utils.book_append_sheet(sample, template.Sheets.CONFIG, "CONFIG");
XLSX.utils.book_append_sheet(sample, XLSX.utils.aoa_to_sheet([[...MERCHANT_HEADERS], ...merchants]), "MERCHANT");
XLSX.utils.book_append_sheet(sample, XLSX.utils.aoa_to_sheet([[...TARGET_HEADERS], ["Area 1", 25, 8, 5, 4], ["Area 2", 20, 6, 4, 3], ["Area 3", 35, 10, 6, 5], ["Area 4", 15, 4, 3, 2], ["Area 5", 20, 5, 4, 3]]), "TARGET");
XLSX.writeFile(sample, path.join(outputDir, "merchant_sample.xlsx"), { compression: true });
