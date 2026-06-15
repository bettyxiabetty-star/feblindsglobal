import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Product } from "@/lib/products";

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Link
      id={product.slug}
      href={`/products#${product.slug}`}
      className="group block overflow-hidden border border-line bg-white transition hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/10"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-background">
        <Image
          src={product.image}
          alt={`${product.name} by FEBlinds Global`}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
      </div>
      <div className="p-5">
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-xl font-semibold text-brand-strong">{product.name}</h3>
          <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-sm border border-line text-brand transition group-hover:border-brand group-hover:bg-brand group-hover:text-white">
            <ArrowUpRight size={17} />
          </span>
        </div>
        <p className="mt-3 text-sm leading-6 text-muted">{product.description}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {product.tags.map((tag) => (
            <span key={tag} className="bg-background px-3 py-1 text-xs font-semibold text-brand">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}
