import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, SlidersHorizontal } from "lucide-react";
import { ProductCard } from "@/components/product-card";
import { SectionHeading } from "@/components/section-heading";
import { products } from "@/lib/products";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Explore FEBlinds Global product categories including roller blinds, zebra blinds, cellular shades, shutters, motorized blinds, curtains, and more.",
  alternates: {
    canonical: "/products",
  },
};

export default function ProductsPage() {
  return (
    <>
      <section className="bg-brand-strong pt-28 text-white">
        <div className="container-shell grid gap-8 pb-16 sm:pb-24 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-accent">Product categories</p>
            <h1 className="mt-5 text-balance text-4xl font-semibold leading-tight tracking-normal sm:text-6xl">
              Window covering programs for trade and project supply.
            </h1>
          </div>
          <p className="max-w-2xl text-lg leading-8 text-white/70">
            Start from proven product categories, then build out fabrics, finishes, motor systems, control options,
            packaging, and specification details as the catalog expands.
          </p>
        </div>
      </section>

      <section className="bg-background py-16 sm:py-24">
        <div className="container-shell">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
            <SectionHeading
              eyebrow="Core range"
              title="Designed to support residential, commercial, hospitality, and multi-family projects."
              description="Each category can be specified by material, finish, control option, opacity, packaging, and target market requirements."
            />
            <div className="border border-line bg-white p-5">
              <div className="flex items-start gap-4">
                <div className="inline-flex size-11 shrink-0 items-center justify-center rounded-sm bg-brand text-white">
                  <SlidersHorizontal size={20} />
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-foreground">Specification-ready range</h2>
                  <p className="mt-2 text-sm leading-6 text-muted">
                    Discuss room type, project scale, material preference, motorization, opacity, lead time, MOQ, and
                    target market needs.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-24">
        <div className="container-shell grid gap-8 border border-line p-6 sm:p-10 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-accent">Need a custom program?</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-normal text-brand-strong sm:text-4xl">
              Share your product list, drawings, or project schedule.
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-6 text-muted">
              FEBlinds Global can help align categories, finish options, quantities, packing expectations, and project
              timelines before quotation.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-sm bg-brand px-6 text-sm font-semibold text-white transition hover:bg-brand-strong"
          >
            Request support <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </>
  );
}
