import Link from "next/link";

export default function SuccessPage() {
  return (
    <main className="p-10">
      <h1 className="text-2xl font-bold">Booking complete</h1>
      <Link href="/">Back home</Link>
    </main>
  );
}
