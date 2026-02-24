import Link from "next/link";
import { ShieldCheck, Sparkles, Star, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/site/Navbar";
import { MobileFloatingCta } from "@/components/site/MobileFloatingCta";
import { SectionFade } from "@/components/site/SectionFade";
import { brand } from "@/lib/brand";

const services = [
  "Exterior Window Cleaning",
  "Interior + Exterior",
  "Screen Cleaning",
  "Track Detailing",
  "Hard Water Removal",
];

export default function HomePage() {
  return (
    <div className="bg-white text-brand-deep">
      <Navbar />
      <main>
        <section className="relative overflow-hidden px-4 pb-16 pt-14 md:px-6">
          <div className="hero-accent absolute -right-24 -top-28 h-72 w-72 rounded-full" />
          <div className="hero-accent absolute -left-20 bottom-8 h-56 w-56 rounded-full opacity-70" />
          <div className="relative mx-auto grid max-w-6xl gap-10 md:grid-cols-2 md:items-center">
            <div className="space-y-6">
              <p className="inline-flex rounded-full bg-brand-lime-tint px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em]">Local • Insured • Property-safe</p>
              <h1 className="text-4xl font-extrabold leading-tight md:text-6xl">Crystal Clear Windows. Booked in 60 Seconds.</h1>
              <p className="max-w-xl text-lg text-brand-deep/80">Fast online quotes. Instant scheduling. Satisfaction guaranteed.</p>
              <div className="flex flex-wrap gap-3">
                <Link href="/quote"><Button size="lg">Get Instant Quote</Button></Link>
                <Link href="#pricing"><Button variant="secondary" size="lg">See Pricing</Button></Link>
              </div>
            </div>
            <div className="rounded-3xl border border-brand-gray bg-white p-6 shadow-xl">
              <div className="space-y-4 text-sm">
                <p className="font-semibold">Reliable arrival windows. Plant-safe solutions. Local ownership.</p>
                {[
                  "Fully insured technicians",
                  "Soft, property-safe cleaning methods",
                  "Simple online booking in minutes",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-brand-accent" />{item}</div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="border-y border-brand-gray bg-brand-lime-tint/60">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-6 px-4 py-4 text-sm font-semibold md:gap-10">
            <span className="inline-flex items-center gap-2"><ShieldCheck className="h-4 w-4" />Fully insured</span>
            <span className="inline-flex items-center gap-2"><Star className="h-4 w-4" />5-star local service</span>
            <span className="inline-flex items-center gap-2"><Sparkles className="h-4 w-4" />Satisfaction guaranteed</span>
          </div>
        </section>

        <SectionFade className="mx-auto max-w-6xl px-4 py-16 md:px-6">
          <h2 className="text-3xl font-bold">How It Works</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {["Get Instant Quote", "Pick Your Time", "Enjoy the Shine"].map((step, i) => (
              <article key={step} className="rounded-2xl border border-brand-gray p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-brand-accent">Step {i + 1}</p>
                <h3 className="mt-2 text-xl font-semibold">{step}</h3>
              </article>
            ))}
          </div>
        </SectionFade>

        <SectionFade id="services" className="bg-brand-lime-tint/50 px-4 py-16 md:px-6">
          <div className="mx-auto max-w-6xl">
            <h2 className="text-3xl font-bold">Services</h2>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {services.map((service) => (
                <article key={service} className="group rounded-2xl border border-brand-gray bg-white p-5 transition hover:shadow-[0_10px_30px_rgba(163,234,87,0.35)]">
                  <h3 className="font-semibold">{service}</h3>
                </article>
              ))}
            </div>
          </div>
        </SectionFade>

        <SectionFade className="mx-auto max-w-6xl px-4 py-16 md:px-6">
          <h2 className="text-3xl font-bold">Before & After</h2>
          <div className="mt-8 overflow-hidden rounded-3xl border border-brand-gray bg-white p-6">
            <div className="relative h-56 w-full rounded-2xl bg-brand-gray/60">
              <div className="absolute inset-y-0 left-0 w-1/2 rounded-l-2xl bg-white" />
              <div className="absolute inset-y-0 left-1/2 w-1 bg-brand-accent" />
              <div className="absolute left-4 top-4 rounded bg-white/90 px-2 py-1 text-xs font-semibold">Before</div>
              <div className="absolute right-4 top-4 rounded bg-white/90 px-2 py-1 text-xs font-semibold">After</div>
            </div>
          </div>
        </SectionFade>

        <SectionFade id="pricing" className="bg-brand-lime-tint/50 px-4 py-16 md:px-6">
          <div className="mx-auto max-w-6xl">
            <h2 className="text-3xl font-bold">Pricing Preview</h2>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {[
                ["Basic Shine", "Routine exterior clean"],
                ["Full Clean", "Interior + exterior balance"],
                ["Premium Detail", "Maximum clarity + detailing"],
              ].map(([name, text]) => (
                <article key={name} className="rounded-2xl border border-brand-gray bg-white p-6">
                  <h3 className="text-xl font-bold">{name}</h3>
                  <p className="mt-2 text-sm text-brand-deep/75">{text}</p>
                  <Link href="/quote" className="mt-5 inline-flex text-sm font-semibold text-brand-accent">Build my quote →</Link>
                </article>
              ))}
            </div>
            <div className="mt-8"><Link href="/quote"><Button size="lg">Get Instant Quote</Button></Link></div>
          </div>
        </SectionFade>

        <SectionFade id="faq" className="mx-auto max-w-6xl px-4 py-16 md:px-6">
          <h2 className="text-3xl font-bold">FAQ</h2>
          <div className="mt-6 space-y-4">
            {[
              ["Are you insured?", "Yes. Every appointment is fully insured and completed by trained technicians."],
              ["Are your products safe around landscaping?", "Yes. We use plant-safe solutions and careful rinse methods."],
              ["How fast can I book?", "Quotes take under a minute, and online scheduling is immediate."],
            ].map(([q, a]) => (
              <article key={q} className="rounded-2xl border border-brand-gray p-5">
                <h3 className="font-semibold">{q}</h3>
                <p className="mt-2 text-sm text-brand-deep/75">{a}</p>
              </article>
            ))}
          </div>
        </SectionFade>
      </main>

      <footer className="border-t border-brand-gray bg-white px-4 py-10 text-sm md:px-6">
        <div className="mx-auto grid max-w-6xl gap-2 md:grid-cols-2">
          <p><strong>Service Area:</strong> {brand.contact.serviceArea}</p>
          <p><strong>Phone:</strong> {brand.contact.phoneDisplay}</p>
          <p><strong>Email:</strong> {brand.contact.email}</p>
          <p><strong>Hours:</strong> {brand.contact.hours}</p>
          <p className="md:col-span-2"><ShieldCheck className="mr-2 inline h-4 w-4" />Fully insured for residential properties.</p>
        </div>
      </footer>
      <MobileFloatingCta />
    </div>
  );
}
