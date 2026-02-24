"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { quoteSchema, type QuoteFormValues } from "@/lib/schemas";
import { calculateQuote, QUOTE_STORAGE_KEY } from "@/lib/pricing";
import { Button } from "@/components/ui/button";
import { currency } from "@/lib/utils";

const totalSteps = 4;

export function QuoteWizard() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [selectedPackage, setSelectedPackage] = useState<"basic" | "full" | "premium">("full");

  const form = useForm<QuoteFormValues>({
    resolver: zodResolver(quoteSchema),
    defaultValues: {
      address: "",
      propertyType: "house",
      windows: 12,
      stories: 1,
      addOns: { interior: false, screens: false, tracks: false, hardWater: false },
      condition: "moderate",
    },
    mode: "onChange",
  });

  const values = form.watch();
  const packages = useMemo(() => calculateQuote({ ...values, stories: values.stories as 1 | 2 | 3 }), [values]);

  const next = async () => {
    const fields: Record<number, (keyof QuoteFormValues | "addOns")[]> = {
      1: ["address", "propertyType"],
      2: ["windows", "stories", "addOns"],
      3: ["condition"],
      4: [],
    };
    const valid = await form.trigger(fields[step] as never);
    if (valid && step < totalSteps) setStep(step + 1);
  };

  const submit = form.handleSubmit((data) => {
    const chosen = packages.find((pkg) => pkg.id === selectedPackage) ?? packages[1];
    localStorage.setItem(QUOTE_STORAGE_KEY, JSON.stringify({ data, packages, chosen, createdAt: new Date().toISOString() }));
    router.push("/book");
  });

  return (
    <form onSubmit={submit} className="space-y-6">
      <div className="h-2 w-full overflow-hidden rounded-full bg-brand-gray">
        <motion.div className="h-full bg-brand-accent" animate={{ width: `${(step / totalSteps) * 100}%` }} />
      </div>
      <p className="text-sm font-semibold">Step {step} of {totalSteps}</p>

      {step === 1 && (
        <div className="space-y-4">
          <label className="block text-sm font-semibold">Address
            <input aria-label="Address" className="mt-1 w-full rounded-xl border border-brand-gray px-3 py-2" {...form.register("address")} />
          </label>
          <label className="block text-sm font-semibold">Property Type
            <select aria-label="Property type" className="mt-1 w-full rounded-xl border border-brand-gray px-3 py-2" {...form.register("propertyType")}>
              <option value="house">House</option><option value="townhome">Townhome</option><option value="apartment">Apartment</option>
            </select>
          </label>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-4">
          <label className="block text-sm font-semibold">Number of windows
            <input type="number" min={1} aria-label="Number of windows" className="mt-1 w-full rounded-xl border border-brand-gray px-3 py-2" {...form.register("windows", { valueAsNumber: true })} />
          </label>
          <label className="block text-sm font-semibold">Stories
            <select aria-label="Stories" className="mt-1 w-full rounded-xl border border-brand-gray px-3 py-2" {...form.register("stories", { valueAsNumber: true })}>
              <option value={1}>1 story</option><option value={2}>2 story</option><option value={3}>3 story</option>
            </select>
          </label>
          <fieldset>
            <legend className="text-sm font-semibold">Add-ons</legend>
            <div className="mt-2 grid gap-2 sm:grid-cols-2">
              {[
                ["addOns.interior", "Interior"],
                ["addOns.screens", "Screens"],
                ["addOns.tracks", "Tracks"],
                ["addOns.hardWater", "Hard water"],
              ].map(([field, label]) => (
                <label key={field} className="flex items-center gap-2 rounded-xl border border-brand-gray px-3 py-2 text-sm">
                  <input type="checkbox" {...form.register(field as "addOns.interior")} />{label}
                </label>
              ))}
            </div>
          </fieldset>
        </div>
      )}

      {step === 3 && (
        <fieldset>
          <legend className="text-sm font-semibold">Condition</legend>
          <div className="mt-2 grid gap-2 sm:grid-cols-3">
            {["light", "moderate", "heavy"].map((condition) => (
              <label key={condition} className="rounded-xl border border-brand-gray px-3 py-2 text-center text-sm capitalize">
                <input type="radio" value={condition} className="mr-2" {...form.register("condition")} />
                {condition === "heavy" ? "Heavy buildup" : condition}
              </label>
            ))}
          </div>
        </fieldset>
      )}

      {step === 4 && (
        <div className="space-y-4">
          {values.addOns?.hardWater && (
            <p className="rounded-xl border border-brand-accent bg-brand-lime-tint p-3 text-sm font-medium">May require quick confirmation before final approval.</p>
          )}
          <div className="grid gap-3 md:grid-cols-3">
            {packages.map((pkg) => (
              <button key={pkg.id} type="button" onClick={() => setSelectedPackage(pkg.id)} className={`rounded-2xl border p-4 text-left ${selectedPackage === pkg.id ? "border-brand-accent bg-brand-lime-tint" : "border-brand-gray"}`}>
                <p className="font-bold">{pkg.name}</p>
                <p className="text-sm text-brand-deep/75">{pkg.description}</p>
                <p className="mt-2 text-2xl font-extrabold">{currency(pkg.price)}</p>
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="flex items-center justify-between">
        <Button type="button" variant="secondary" onClick={() => setStep(Math.max(1, step - 1))} disabled={step === 1}>Back</Button>
        {step < 4 ? <Button type="button" onClick={next}>Continue</Button> : <Button type="submit">Continue to Booking</Button>}
      </div>
    </form>
  );
}
