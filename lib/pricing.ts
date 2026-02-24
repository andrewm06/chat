export const pricingConfig = {
  ratePerWindow: 8,
  storyMultiplier: {
    1: 1,
    2: 1.25,
    3: 1.5,
  },
  interiorMultiplier: 1.4,
  screensPer: 3,
  tracksPer: 2,
  hardWaterFlat: 75,
  heavyBuildupMultiplier: 1.25,
} as const;

export type PropertyType = "house" | "townhome" | "apartment";
export type ConditionType = "light" | "moderate" | "heavy";

export type QuoteInput = {
  address: string;
  propertyType: PropertyType;
  windows: number;
  stories: 1 | 2 | 3;
  addOns: {
    interior: boolean;
    screens: boolean;
    tracks: boolean;
    hardWater: boolean;
  };
  condition: ConditionType;
};

export type QuotePackage = {
  id: "basic" | "full" | "premium";
  name: string;
  description: string;
  price: number;
};

export function calculateQuote(input: QuoteInput): QuotePackage[] {
  const storyMultiplier = pricingConfig.storyMultiplier[input.stories];
  let base = input.windows * pricingConfig.ratePerWindow * storyMultiplier;

  if (input.addOns.interior) {
    base *= pricingConfig.interiorMultiplier;
  }

  if (input.addOns.screens) {
    base += input.windows * pricingConfig.screensPer;
  }

  if (input.addOns.tracks) {
    base += input.windows * pricingConfig.tracksPer;
  }

  if (input.addOns.hardWater) {
    base += pricingConfig.hardWaterFlat;
  }

  if (input.condition === "heavy") {
    base *= pricingConfig.heavyBuildupMultiplier;
  }

  const round = (value: number) => Math.round(value);

  return [
    {
      id: "basic",
      name: "Basic Shine",
      description: "Exterior glass refresh for routine upkeep.",
      price: round(base),
    },
    {
      id: "full",
      name: "Full Clean",
      description: "Balanced inside-out detail for most homes.",
      price: round(base * 1.2),
    },
    {
      id: "premium",
      name: "Premium Detail",
      description: "Our most complete finish with meticulous detailing.",
      price: round(base * 1.45),
    },
  ];
}

export const QUOTE_STORAGE_KEY = "lime-quote";
export const BOOKING_STORAGE_KEY = "lime-booking";
