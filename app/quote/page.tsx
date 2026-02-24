import { Navbar } from "@/components/site/Navbar";
import { QuoteWizard } from "@/components/quote/QuoteWizard";

export default function QuotePage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main className="mx-auto max-w-3xl px-4 py-10 md:px-6">
        <h1 className="text-4xl font-extrabold">Instant Quote</h1>
        <p className="mt-2 text-brand-deep/75">Answer a few quick questions to see pricing instantly.</p>
        <div className="mt-8 rounded-3xl border border-brand-gray p-6 shadow-sm">
          <QuoteWizard />
        </div>
      </main>
    </div>
  );
}
