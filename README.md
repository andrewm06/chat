# Lime Window Cleaning Website

Production-ready Next.js App Router website for **Lime Window Cleaning** with:
- Marketing homepage (`/`)
- Multi-step instant quote wizard (`/quote`)
- Booking flow with scheduling (`/book`)
- Confirmation page with downloadable ICS calendar (`/book/confirmation`)
- Mock booking API (`/api/booking`)

## Tech Stack
- Next.js (App Router) + TypeScript
- Tailwind CSS
- shadcn-style UI components
- React Hook Form + Zod
- Framer Motion
- lucide-react

## Folder Structure

```txt
app/
  api/
    booking/route.ts
  book/
    confirmation/page.tsx
    page.tsx
  quote/page.tsx
  globals.css
  layout.tsx
  page.tsx
components/
  book/BookingFlow.tsx
  quote/QuoteWizard.tsx
  site/
    MobileFloatingCta.tsx
    Navbar.tsx
    SectionFade.tsx
  ui/
    button.tsx
lib/
  brand.ts
  pricing.ts
  schemas.ts
  utils.ts
tailwind.config.ts
```

## Setup

1. Install dependencies
```bash
npm install
```

2. Run development server
```bash
npm run dev
```

3. Open:
- Home: `http://localhost:3000`
- Quote: `http://localhost:3000/quote`
- Booking: `http://localhost:3000/book`

## Configuration Guide

### Change phone number
Edit `lib/brand.ts`:
- `contact.phoneDisplay`
- `contact.phoneHref`

### Change service area
Edit `lib/brand.ts`:
- `contact.serviceArea`

### Edit pricing constants
Edit `lib/pricing.ts` in `pricingConfig`:
- `ratePerWindow`
- `storyMultiplier`
- `interiorMultiplier`
- `screensPer`
- `tracksPer`
- `hardWaterFlat`
- `heavyBuildupMultiplier`

### Replace logo file
Replace branding UI in `components/branding/LimeLogo.tsx` or swap to your own SVG/asset and update imports where used.

## Booking + Quote behavior
- Quote wizard computes dynamic package prices from constants and stores quote in localStorage.
- Booking page loads quote from localStorage, enforces valid future slots (Mon–Sat, 9 AM–6 PM, every 2 hours), and submits to mocked API.
- Confirmation page shows booking ID, date/time, quote breakdown, and supports ICS download.
