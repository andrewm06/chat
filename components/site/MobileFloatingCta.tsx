import Link from "next/link";

export function MobileFloatingCta() {
  return (
    <Link
      href="/quote"
      className="fixed bottom-4 left-4 right-4 z-50 inline-flex h-12 items-center justify-center rounded-full bg-brand-deep text-sm font-semibold text-white shadow-lg md:hidden"
      aria-label="Get instant quote"
    >
      Get Instant Quote
    </Link>
  );
}
