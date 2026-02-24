import { NextResponse } from "next/server";

function buildICS(bookingId: string, startIso: string, summary: string) {
  const start = new Date(startIso);
  const end = new Date(start.getTime() + 2 * 60 * 60 * 1000);
  const toICSDate = (date: Date) => date.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");

  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Lime Window Cleaning//Booking//EN",
    "BEGIN:VEVENT",
    `UID:${bookingId}@limewindowcleaning.com`,
    `DTSTAMP:${toICSDate(new Date())}`,
    `DTSTART:${toICSDate(start)}`,
    `DTEND:${toICSDate(end)}`,
    `SUMMARY:${summary}`,
    "DESCRIPTION:Window cleaning appointment",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
}

export async function POST(request: Request) {
  const body = await request.json();
  const bookingId = `LWC-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;

  const when = body.customer.slot;
  const packageName = body.quote.chosen.name;
  const quotePrice = body.quote.chosen.price;

  return NextResponse.json({
    bookingId,
    when,
    packageName,
    quotePrice,
    quoteBreakdown: body.quote,
    ics: buildICS(bookingId, when, `${packageName} - Lime Window Cleaning`),
  });
}
