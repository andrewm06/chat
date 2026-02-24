"use client";

import { useState } from "react";
import Link from "next/link";
import { format } from "date-fns";
import { BOOKING_STORAGE_KEY } from "@/lib/pricing";
import { Button } from "@/components/ui/button";
import { currency } from "@/lib/utils";

type BookingResult = {
  bookingId: string;
  when: string;
  packageName: string;
  quotePrice: number;
  ics: string;
};

export default function ConfirmationPage() {
  const [booking] = useState<BookingResult | null>(() => {
    if (typeof window === "undefined") return null;
    const value = localStorage.getItem(BOOKING_STORAGE_KEY);
    return value ? JSON.parse(value) : null;
  });

  const downloadICS = () => {
    if (!booking) return;
    const blob = new Blob([booking.ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `lime-booking-${booking.bookingId}.ics`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!booking) return <div className="p-8">No booking found.</div>;

  return (
    <main className="mx-auto min-h-screen max-w-3xl px-4 py-16">
      <h1 className="text-4xl font-extrabold">You&apos;re Confirmed</h1>
      <p className="mt-2 text-brand-deep/75">Thanks for booking with Lime Window Cleaning.</p>
      <div className="mt-8 space-y-2 rounded-2xl border border-brand-gray p-6">
        <p><strong>Booking ID:</strong> {booking.bookingId}</p>
        <p><strong>Date/time:</strong> {format(new Date(booking.when), "EEEE, MMM d, yyyy h:mm a")}</p>
        <p><strong>Package:</strong> {booking.packageName}</p>
        <p><strong>Quote:</strong> {currency(booking.quotePrice)}</p>
      </div>
      <div className="mt-6 flex gap-3">
        <Button onClick={downloadICS}>Download ICS</Button>
        <Link href="/"><Button variant="secondary">Back Home</Button></Link>
      </div>
    </main>
  );
}
