import Link from "next/link";
import { brand } from "@/lib/brand";
import { Button } from "@/components/ui/button";

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-brand-gray bg-white/95 backdrop-blur">
      <nav className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4 md:px-6" aria-label="Main navigation">
        <Link href="/" className="text-lg font-extrabold tracking-tight text-brand-deep">
          Lime <span className="text-brand-accent">Window Cleaning</span>
        </Link>
        <div className="hidden items-center gap-6 text-sm font-medium text-brand-deep md:flex">
          <Link href="/#services">Services</Link>
          <Link href="/#pricing">Pricing</Link>
          <Link href="/#faq">FAQ</Link>
          <Link href={`tel:${brand.contact.phoneHref}`}>{brand.contact.phoneDisplay}</Link>
        </div>
        <Link href="/quote">
          <Button size="sm">Get Quote</Button>
        </Link>
      </nav>
    </header>
  );
}
