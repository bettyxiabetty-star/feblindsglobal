import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Building2, Mail, MapPin, MessageSquareText } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact FEBlinds Global for B2B window covering manufacturing inquiries, product programs, and project supply discussions.",
  alternates: {
    canonical: "/contact",
  },
};

const inquiryTypes = [
  "Project supply",
  "Wholesale program",
  "Product sampling",
  "Motorized blinds",
  "Custom specifications",
  "Packaging and lead time",
];

export default function ContactPage() {
  return (
    <>
      <section className="bg-brand-strong pt-28 text-white">
        <div className="container-shell grid gap-8 pb-16 sm:pb-24 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-accent">Contact</p>
            <h1 className="mt-5 text-balance text-4xl font-semibold leading-tight tracking-normal sm:text-6xl">
              Start a B2B window coverings inquiry.
            </h1>
          </div>
          <p className="max-w-2xl text-lg leading-8 text-white/70">
            Tell us about your market, product category, project timeline, and required specifications so we can prepare
            a focused manufacturing conversation.
          </p>
        </div>
      </section>

      <section className="bg-background py-16 sm:py-24">
        <div className="container-shell grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <SectionHeading
              eyebrow="Business inquiries"
              title="For developers, builders, designers, dealers, and wholesalers."
              description="Use this page as the first contact point for product programs, samples, quotation preparation, or supply discussions for the United States and Australia."
            />
            <div className="mt-8 space-y-4">
              {[
                { icon: Building2, title: "Company", value: "FEBlinds Global" },
                { icon: MapPin, title: "Factory", value: "Beijing, China" },
                { icon: Mail, title: "Email", value: "sales@feblindsglobal.com" },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="flex gap-4 border border-line bg-white p-5">
                    <div className="inline-flex size-11 shrink-0 items-center justify-center rounded-sm bg-brand text-white">
                      <Icon size={20} />
                    </div>
                    <div>
                      <p className="text-sm text-muted">{item.title}</p>
                      <p className="mt-1 font-semibold text-foreground">{item.value}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="border border-line bg-white p-5 sm:p-7">
            <div className="mb-7 flex items-start gap-4">
              <div className="inline-flex size-11 shrink-0 items-center justify-center rounded-sm bg-accent text-white">
                <MessageSquareText size={20} />
              </div>
              <div>
                <h2 className="text-2xl font-semibold tracking-normal text-brand-strong">Inquiry brief</h2>
                <p className="mt-2 text-sm leading-6 text-muted">
                  Share the first details of your project, product program, or wholesale requirement.
                </p>
              </div>
            </div>
            <form className="grid gap-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="grid gap-2 text-sm font-medium text-foreground">
                  Name
                  <input
                    className="min-h-12 border border-line bg-background px-4 text-base outline-none transition focus:border-brand"
                    name="name"
                    placeholder="Your name"
                  />
                </label>
                <label className="grid gap-2 text-sm font-medium text-foreground">
                  Company
                  <input
                    className="min-h-12 border border-line bg-background px-4 text-base outline-none transition focus:border-brand"
                    name="company"
                    placeholder="Company name"
                  />
                </label>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="grid gap-2 text-sm font-medium text-foreground">
                  Email
                  <input
                    className="min-h-12 border border-line bg-background px-4 text-base outline-none transition focus:border-brand"
                    name="email"
                    type="email"
                    placeholder="name@company.com"
                  />
                </label>
                <label className="grid gap-2 text-sm font-medium text-foreground">
                  Market
                  <select
                    className="min-h-12 border border-line bg-background px-4 text-base outline-none transition focus:border-brand"
                    name="market"
                    defaultValue=""
                  >
                    <option value="" disabled>
                      Select market
                    </option>
                    <option>United States</option>
                    <option>Australia</option>
                    <option>Other</option>
                  </select>
                </label>
              </div>
              <label className="grid gap-2 text-sm font-medium text-foreground">
                Message
                <textarea
                  className="min-h-36 resize-y border border-line bg-background px-4 py-3 text-base outline-none transition focus:border-brand"
                  name="message"
                  placeholder="Tell us about product categories, quantity, project type, target lead time, and requirements."
                />
              </label>
              <Link
                href="mailto:sales@feblindsglobal.com?subject=FEBlinds%20Global%20B2B%20Inquiry"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-sm bg-brand px-6 text-sm font-semibold text-white transition hover:bg-brand-strong"
              >
                Email inquiry <ArrowRight size={17} />
              </Link>
            </form>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-24">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Typical inquiry topics"
            title="Helpful details for faster quotation preparation."
            description="A clear brief helps us understand category needs, quantities, project timing, and specification priorities."
          />
          <div className="mt-8 flex flex-wrap gap-3">
            {inquiryTypes.map((type) => (
              <span key={type} className="border border-line bg-background px-4 py-2 text-sm font-semibold text-brand">
                {type}
              </span>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
