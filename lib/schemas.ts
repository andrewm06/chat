import { z } from "zod";

export const quoteSchema = z.object({
  address: z.string().min(5, "Enter a valid address."),
  propertyType: z.enum(["house", "townhome", "apartment"]),
  windows: z.number().min(1).max(100),
  stories: z.number().refine((value) => [1, 2, 3].includes(value), "Select stories."),
  addOns: z.object({
    interior: z.boolean(),
    screens: z.boolean(),
    tracks: z.boolean(),
    hardWater: z.boolean(),
  }),
  condition: z.enum(["light", "moderate", "heavy"]),
});

export const bookingSchema = z.object({
  name: z.string().min(2, "Please enter your name."),
  phone: z.string().min(10, "Please enter a valid phone number."),
  email: z.email("Please enter a valid email."),
  notes: z.string().max(500).optional(),
  slot: z.string().min(1, "Select a time slot."),
});

export type QuoteFormValues = z.output<typeof quoteSchema>;
export type BookingFormValues = z.output<typeof bookingSchema>;
