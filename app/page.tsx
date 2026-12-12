import { AddToBagBar } from "@/components/AddToBagBar";
import { ProductPhoto } from "@/components/ProductPhoto";
import { ProductSummary } from "@/components/ProductSummary";
import { SizeGrid } from "@/components/SizeGrid";
import { product, sizes } from "@/lib/product";

export default function Page() {
  return (
    <>
      <main className="mx-auto max-w-[430px] pb-bar">
        <ProductSummary name={product.name} colorway={product.colorway} price={product.price} />
        <ProductPhoto label="Main photo placeholder" priority testId="main-photo" />

        <section aria-labelledby="size-heading" className="px-gutter">
          <h2 id="size-heading" className="flex h-12 items-center text-base font-semibold">
            Select size (US men&apos;s / women&apos;s)
          </h2>
          <SizeGrid sizes={sizes} />
          <p className="flex h-12 items-center gap-2 text-sm text-muted">
            <span aria-hidden="true" className="size-2 rounded-full bg-low-stock" />
            Low stock
          </p>
        </section>

        <section className="min-h-40 px-gutter py-4">
          <h2 className="text-lg font-semibold">Tech copy</h2>
          <p className="mt-2 text-muted">Placeholder: product description and technology notes to come.</p>
        </section>

        <section className="min-h-24 px-gutter py-4">
          <h2 className="text-lg font-semibold">Reviews</h2>
          <p className="mt-2 text-muted">No reviews yet.</p>
        </section>

        <section aria-label="Details" className="px-gutter">
          <p className="flex h-12 items-center">Launch date: {product.launchDate}</p>
          <ProductPhoto label="Detail photo placeholder" />
        </section>

        <footer className="px-gutter py-4 text-sm text-muted">
          Student concept. Not an official Nike page.
        </footer>
      </main>
      <AddToBagBar />
    </>
  );
}
