import { SizeButton } from "@/components/SizeButton";
import type { Size } from "@/lib/product";

export function SizeGrid({ sizes }: { sizes: Size[] }) {
  return (
    <ul data-testid="size-grid" className="grid grid-cols-4 gap-2">
      {sizes.map((size) => (
        <li key={size.sku}>
          <SizeButton size={size} />
        </li>
      ))}
    </ul>
  );
}
