import type { Size, StockStatus } from "@/lib/product";

// Every state shares one height and border width, so the grid never shifts.
const base =
  "relative flex h-size-button w-full flex-col items-center justify-center overflow-hidden rounded-md border-2 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

const states: Record<StockStatus, string> = {
  in_stock: "border-ink bg-white",
  low_stock: "border-ink bg-white",
  sold_out: "border-sold-out bg-sold-out text-muted",
};

const spoken: Record<StockStatus, string> = {
  in_stock: "",
  low_stock: ", low stock",
  sold_out: ", sold out",
};

export function SizeButton({ size }: { size: Size }) {
  return (
    <button
      type="button"
      disabled={size.status === "sold_out"}
      data-testid={size.status === "sold_out" ? "size-button-sold-out" : "size-button"}
      // The name starts with the visible text so voice control ("tap M 4.5") still finds it.
      aria-label={`M ${size.men} W ${size.women}: men's ${size.men}, women's ${size.women}${spoken[size.status]}`}
      className={`${base} ${states[size.status]}`}
    >
      <span className="text-base leading-5 font-semibold">M {size.men}</span>{" "}
      <span className="text-sm leading-[1.125rem]">W {size.women}</span>
      {size.status === "low_stock" && (
        <span aria-hidden="true" className="absolute top-1 right-1 size-2 rounded-full bg-low-stock" />
      )}
      {size.status === "sold_out" && (
        <svg aria-hidden="true" className="absolute inset-0 size-full" preserveAspectRatio="none" viewBox="0 0 100 100">
          <line x1="0" y1="100" x2="100" y2="0" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke" opacity="0.5" />
        </svg>
      )}
    </button>
  );
}
