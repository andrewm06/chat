"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { addDays, format, setHours, setMinutes } from "date-fns";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { bookingSchema, type BookingFormValues } from "@/lib/schemas";
import { BOOKING_STORAGE_KEY, QUOTE_STORAGE_KEY } from "@/lib/pricing";
import { currency } from "@/lib/utils";
import { Button } from "@/components/ui/button";

type StoredQuote = {
  data: { address: string; addOns: { hardWater: boolean } };
  chosen: { name: string; price: number };
  packages: { name: string; price: number }[];
};

function getSlots() {
  const slots: Date[] = [];
  const now = new Date();
  for (let d = 1; d <= 21; d += 1) {
    const day = addDays(now, d);
    if (day.getDay() === 0) continue;
    [9, 11, 13, 15, 17].forEach((hour) => {
      const slot = setMinutes(setHours(new Date(day), hour), 0);
      if (slot.getTime() - now.getTime() >= 24 * 60 * 60 * 1000) slots.push(slot);
    });
  }
  return slots;
}

export function BookingFlow() {
  const router = useRouter();
  const [quote] = useState<StoredQuote | null>(() => {
    if (typeof window === "undefined") return null;
    const value = localStorage.getItem(QUOTE_STORAGE_KEY);
    return value ? JSON.parse(value) : null;
  });
  const slots = useMemo(() => getSlots(), []);
  const form = useForm<BookingFormValues>({ resolver: zodResolver(bookingSchema), defaultValues: { name: "", email: "", phone: "", notes: "", slot: "" } });

  const submit = form.handleSubmit(async (values) => {
    if (!quote) return;
    const payload = { quote, customer: values };
    const response = await fetch("/api/booking", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
    const result = await response.json();
    localStorage.setItem(BOOKING_STORAGE_KEY, JSON.stringify(result));
    router.push("/book/confirmation");
  });

  if (!quote) return <p className="rounded-xl border border-brand-gray p-4">No quote found. Please create your quote first.</p>;

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
      <aside className="rounded-2xl border border-brand-gray p-5">
        <h2 className="text-xl font-bold">Quote Summary</h2>
        <p className="mt-2 text-sm">{quote.data.address}</p>
        <p className="mt-2 text-sm font-semibold">Selected package: {quote.chosen.name}</p>
        <p className="text-3xl font-extrabold">{currency(quote.chosen.price)}</p>
        {quote.data.addOns.hardWater && <p className="mt-3 rounded-xl bg-brand-lime-tint p-2 text-xs font-medium">Hard water service may require quick confirmation before final approval.</p>}
      </aside>

      <form onSubmit={submit} className="space-y-4 rounded-2xl border border-brand-gray p-5">
        <h2 className="text-xl font-bold">Pick Date & Time</h2>
        <p className="text-sm text-brand-deep/70">Mon–Sat, 9am–6pm, 2-hour intervals.</p>
        <div className="grid max-h-52 gap-2 overflow-auto rounded-xl border border-brand-gray p-2">
          {slots.map((slot) => {
            const value = slot.toISOString();
            return (
              <label key={value} className="rounded-lg border border-brand-gray px-3 py-2 text-sm">
                <input type="radio" value={value} className="mr-2" {...form.register("slot")} aria-label={`Select ${format(slot, "EEE MMM d, h:mm a")}`} />
                {format(slot, "EEE MMM d, h:mm a")}
              </label>
            );
          })}
        </div>

        {[
          ["name", "Name", "text"],
          ["phone", "Phone", "tel"],
          ["email", "Email", "email"],
        ].map(([field, label, type]) => (
          <label key={field} className="block text-sm font-semibold">{label}
            <input type={type} className="mt-1 w-full rounded-xl border border-brand-gray px-3 py-2" {...form.register(field as "name" | "phone" | "email")} />
          </label>
        ))}
        <label className="block text-sm font-semibold">Notes
          <textarea className="mt-1 w-full rounded-xl border border-brand-gray px-3 py-2" rows={3} {...form.register("notes")} />
        </label>
        <Button type="submit">Confirm Booking</Button>
      </form>
    </div>
  );
}
