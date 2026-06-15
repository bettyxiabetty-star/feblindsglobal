import Link from "next/link";
import { products } from "@/lib/products";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/products", label: "Products" },
  { href: "/contact", label: "Contact" },
];

export function SiteFooter() {
  return (
    <footer className="bg-[#101917] text-white">
      <div className="container-shell grid gap-10 py-12 sm:grid-cols-[1.2fr_0.8fr_0.8fr] sm:py-16">
        <div>
          <Link href="/" className="inline-flex items-center gap-3">
            <span className="flex size-10 items-center justify-center rounded-sm border border-white/15 bg-white/10 font-mono text-sm font-semibold">
              FE
            </span>
            <span>
              <span className="block font-semibold">FEBlinds Global</span>
              <span className="block text-sm text-white/55">Founded in 2004 | Beijing, China</span>
            </span>
          </Link>
          <p className="mt-5 max-w-md text-sm leading-7 text-white/60">
            B2B window coverings manufacturer serving developers, builders, designers, dealers, and wholesalers in the
            United States and Australia.
          </p>
        </div>
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-white/45">Navigation</h2>
          <div className="mt-5 grid gap-3">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className="text-sm text-white/70 transition hover:text-white">
                {item.label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-white/45">Products</h2>
          <div className="mt-5 grid grid-cols-2 gap-3">
            {products.slice(0, 8).map((product) => (
              <Link key={product.slug} href="/products" className="text-sm text-white/70 transition hover:text-white">
                {product.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-shell flex flex-col gap-3 py-6 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 FEBlinds Global. All rights reserved.</p>
          <p>feblindsglobal.com</p>
        </div>
      </div>
    </footer>
  );
}
