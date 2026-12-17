// Stock comes from the dated 8 December 2026 snapshot (9 sold out, 7 low stock, 10 in stock).
import rows from "@/Pegasus Size and Stock Snapshot, 8 December 2026.json";

export type StockStatus = "in_stock" | "low_stock" | "sold_out";

export type Size = {
  sku: string;
  men: number;
  women: number;
  status: StockStatus;
};

const ordered = [...rows].sort((a, b) => a.display_order - b.display_order);
const first = ordered[0];

export const product = {
  name: first.product_name,
  colorway: first.colorway,
  // The data lists no currency; USD is assumed.
  price: new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(first.price),
  launchDate: new Intl.DateTimeFormat("en-GB", { dateStyle: "long", timeZone: "UTC" }).format(
    new Date(first.launch_date),
  ),
};

export const sizes: Size[] = ordered.map((row) => ({
  sku: row.sku,
  men: row.size_us_men,
  women: row.size_us_women,
  status: row.stock_status as StockStatus,
}));
