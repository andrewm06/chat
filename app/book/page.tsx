import { Navbar } from "@/components/site/Navbar";
import { BookingFlow } from "@/components/book/BookingFlow";

export default function BookPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 py-10 md:px-6">
        <h1 className="text-4xl font-extrabold">Book Your Cleaning</h1>
        <p className="mt-2 text-brand-deep/75">Choose your slot and confirm details.</p>
        <div className="mt-8">
          <BookingFlow />
        </div>
      </main>
    </div>
  );
}
