import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about FEBlinds Global, a Beijing-based B2B window coverings manufacturer founded in 2004.",
  alternates: {
    canonical: "/about",
  },
};

const timeline = [
  ["2004", "FEBlinds Global was founded with a focus on window covering manufacturing."],
  ["20+ years", "Manufacturing expertise across blinds, shades, shutters, curtains, and motorized solutions."],
  ["Today", "Serving B2B partners in the United States, Australia, and other export markets."],
];

const principles = [
  "Clear product specification and sampling communication",
  "Manufacturing programs suitable for project and wholesale demand",
  "Steady quality control from materials to final packing",
  "Long-term trade relationships built around reliability",
];

export default function AboutPage() {
  return (
    <>
      <section className="bg-brand-strong pt-28 text-white">
        <div className="container-shell grid gap-10 pb-16 sm:pb-24 lg:grid-cols-[0.95fr_1.05fr] lg:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-accent">About FEBlinds Global</p>
            <h1 className="mt-5 text-balance text-4xl font-semibold leading-tight tracking-normal sm:text-6xl">
              Two decades of window covering manufacturing experience.
            </h1>
          </div>
          <p className="max-w-2xl text-lg leading-8 text-white/70">
            Founded in 2004, FEBlinds Global is a B2B manufacturing partner for blinds, shades, shutters, curtains, and
            motorized window covering programs. Our factory is located in Beijing, China.
          </p>
        </div>
      </section>

      <section className="bg-background py-16 sm:py-24">
        <div className="container-shell grid gap-10 lg:grid-cols-[1fr_0.9fr] lg:items-center">
          <div className="relative min-h-[420px] overflow-hidden border border-line bg-white">
            <Image
              src="/images/factory-detail.svg"
              alt="FEBlinds Global factory and production detail"
              fill
              className="object-cover"
              priority
            />
          </div>
          <div>
            <SectionHeading
              eyebrow="Factory in Beijing"
              title="Manufacturing rooted in practical execution."
              description="For B2B partners, a good supplier is measured by repeatability, communication, and product readiness. FEBlinds Global is structured to support project specifications and recurring wholesale programs."
            />
            <div className="mt-8 space-y-4">
              {principles.map((item) => (
                <div key={item} className="flex gap-3 text-sm leading-6 text-muted">
                  <CheckCircle2 className="mt-0.5 shrink-0 text-accent" size={19} />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-24">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Company timeline"
            title="A focused manufacturer for evolving global window covering demand."
            description="FEBlinds Global is positioned for long-term trade relationships, from early sampling and specification alignment to repeat supply programs."
          />
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {timeline.map(([year, description]) => (
              <article key={year} className="border border-line p-6">
                <div className="font-mono text-3xl font-semibold text-brand">{year}</div>
                <p className="mt-5 text-sm leading-6 text-muted">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-background py-16 sm:py-24">
        <div className="container-shell grid gap-8 border border-line bg-brand-strong p-6 text-white sm:p-10 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-accent">Partner with us</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-normal sm:text-4xl">
              Ready to discuss a project or product program?
            </h2>
          </div>
          <Link
            href="/contact"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-sm bg-accent px-6 text-sm font-semibold text-white transition hover:bg-[#a37734]"
          >
            Contact FEBlinds <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </>
  );
}
