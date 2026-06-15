import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck, Factory, Globe2, Layers3, Ruler, ShieldCheck, Truck } from "lucide-react";
import { ProductCard } from "@/components/product-card";
import { SectionHeading } from "@/components/section-heading";
import { products } from "@/lib/products";

const trustStats = [
  { value: "2004", label: "Founded" },
  { value: "20+", label: "Years manufacturing expertise" },
  { value: "10", label: "Core product categories" },
  { value: "US / AU", label: "Primary partner markets" },
];

const capabilities = [
  {
    icon: Factory,
    title: "Factory-led production",
    description: "Beijing-based manufacturing with coordinated sampling, production, inspection, and export workflows.",
  },
  {
    icon: Ruler,
    title: "Project-ready customization",
    description: "Product programs can be shaped around dimensions, fabrics, controls, packaging, and trade requirements.",
  },
  {
    icon: ShieldCheck,
    title: "Quality control mindset",
    description: "Built for B2B partners who need consistent finish, dependable lead times, and repeatable specifications.",
  },
  {
    icon: Truck,
    title: "Global supply support",
    description: "Designed for developers, builders, designers, dealers, wholesalers, and project procurement teams.",
  },
];

export default function Home() {
  const featuredProducts = products.slice(0, 6);

  return (
    <>
      <section className="relative isolate overflow-hidden bg-brand-strong text-white">
        <div className="absolute inset-0 opacity-35">
          <Image
            src="/images/hero-window-coverings.svg"
            alt="Modern window coverings manufacturing showroom"
            fill
            priority
            className="object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(15,43,40,0.94)_0%,rgba(15,43,40,0.78)_52%,rgba(15,43,40,0.35)_100%)]" />
        <div className="container-shell relative grid min-h-[690px] content-end gap-10 pb-10 pt-28 sm:min-h-[720px] lg:grid-cols-[1.05fr_0.95fr] lg:items-end lg:pb-16">
          <div className="max-w-3xl">
            <p className="mb-5 inline-flex rounded-full border border-white/20 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-white/80">
              B2B Window Coverings Manufacturer
            </p>
            <h1 className="text-balance text-5xl font-semibold leading-[0.98] tracking-normal sm:text-6xl lg:text-7xl">
              FEBlinds Global
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/80 sm:text-xl">
              High-end window covering programs for developers, builders, designers, dealers, and wholesalers across the
              United States and Australia.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/products"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-sm bg-accent px-6 text-sm font-semibold text-white transition hover:bg-[#a37734]"
              >
                View Products <ArrowRight size={18} />
              </Link>
              <Link
                href="/contact"
                className="inline-flex min-h-12 items-center justify-center rounded-sm border border-white/25 px-6 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Start an Inquiry
              </Link>
            </div>
          </div>
          <div className="grid grid-cols-2 border border-white/15 bg-white/10 backdrop-blur-md">
            {trustStats.map((stat) => (
              <div key={stat.label} className="border-b border-r border-white/15 p-5 last:border-r-0 sm:p-6">
                <div className="font-mono text-3xl font-semibold text-white">{stat.value}</div>
                <div className="mt-2 text-sm leading-5 text-white/70">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-background py-16 sm:py-24">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Manufacturing partner"
            title="Built for trade programs that need scale, finish, and dependable execution."
            description="FEBlinds Global combines two decades of window covering production experience with a practical B2B service model for project and wholesale partners."
          />
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {capabilities.map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.title} className="border border-line bg-surface p-6">
                  <div className="mb-6 inline-flex size-11 items-center justify-center rounded-sm bg-brand text-white">
                    <Icon size={21} />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">{item.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-muted">{item.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-24">
        <div className="container-shell">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
            <SectionHeading
              eyebrow="Product range"
              title="Complete window covering categories for residential, commercial, and hospitality projects."
              description="Start with core blind, shade, shutter, and curtain programs, then expand into dedicated product pages as catalogs, fabrics, motors, and certifications are added."
            />
            <div className="flex justify-start lg:justify-end">
              <Link
                href="/products"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-sm border border-brand px-5 text-sm font-semibold text-brand transition hover:bg-brand hover:text-white"
              >
                Explore all categories <ArrowRight size={17} />
              </Link>
            </div>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProducts.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section className="overflow-hidden bg-brand-strong text-white">
        <div className="container-shell grid gap-10 py-16 sm:py-24 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-accent">Why FEBlinds Global</p>
            <h2 className="mt-4 text-balance text-3xl font-semibold tracking-normal sm:text-5xl">
              A China-based manufacturing team shaped for global B2B expectations.
            </h2>
            <p className="mt-6 text-base leading-8 text-white/70">
              Our role is to help partners source window coverings with clarity: aligned specifications, disciplined
              production communication, and product programs that can grow from sample orders to recurring supply.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              ["Market focus", "United States and Australia"],
              ["Partner types", "Developers, builders, designers, dealers, wholesalers"],
              ["Factory location", "Beijing, China"],
              ["Core promise", "Consistent manufacturing and trade support"],
            ].map(([label, value]) => (
              <div key={label} className="border border-white/15 bg-white/10 p-6">
                <p className="text-sm text-white/55">{label}</p>
                <p className="mt-3 text-xl font-semibold">{value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-background py-16 sm:py-24">
        <div className="container-shell grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <div>
            <SectionHeading
              eyebrow="Trade support"
              title="A clear path from product selection to specification and quotation."
              description="The site is structured around practical B2B buying needs: product discovery, project context, specification conversations, and partner follow-up."
            />
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/about"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-sm bg-brand px-5 text-sm font-semibold text-white transition hover:bg-brand-strong"
              >
                About the factory <ArrowRight size={17} />
              </Link>
              <Link
                href="/contact"
                className="inline-flex min-h-11 items-center justify-center rounded-sm border border-line px-5 text-sm font-semibold text-foreground transition hover:border-brand"
              >
                Contact sales
              </Link>
            </div>
          </div>
          <div className="manufacturing-grid border border-line bg-white p-4 luxury-shadow">
            <div className="grid gap-3 sm:grid-cols-3">
              {[
                { icon: Layers3, label: "Organized catalog" },
                { icon: BadgeCheck, label: "Specification clarity" },
                { icon: Globe2, label: "Global partner support" },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.label} className="flex min-h-36 flex-col justify-between bg-background p-5">
                    <Icon className="text-accent" size={28} />
                    <p className="text-base font-semibold text-brand-strong">{item.label}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
