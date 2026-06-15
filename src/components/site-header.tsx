import Link from "next/link";
import { Menu } from "lucide-react";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/products", label: "Products" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-brand-strong/90 text-white backdrop-blur-xl">
      <div className="container-shell flex min-h-20 items-center justify-between gap-5">
        <Link href="/" className="group flex items-center gap-3" aria-label="FEBlinds Global home">
          <span className="flex size-10 items-center justify-center rounded-sm border border-white/15 bg-white/10 font-mono text-sm font-semibold tracking-normal">
            FE
          </span>
          <span className="leading-tight">
            <span className="block text-sm font-semibold tracking-normal">FEBlinds Global</span>
            <span className="block text-xs text-white/55">B2B Manufacturer</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary navigation">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm font-medium text-white/70 transition hover:text-white">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            className="hidden min-h-10 items-center justify-center rounded-sm bg-accent px-4 text-sm font-semibold text-white transition hover:bg-[#a37734] sm:inline-flex"
          >
            Inquiry
          </Link>
          <details className="group relative md:hidden">
            <summary className="flex size-10 cursor-pointer list-none items-center justify-center rounded-sm border border-white/15 text-white marker:hidden">
              <Menu size={20} />
            </summary>
            <div className="absolute right-0 mt-3 w-56 border border-white/10 bg-brand-strong p-2 shadow-2xl">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block px-4 py-3 text-sm font-medium text-white/80 hover:bg-white/10 hover:text-white"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}
